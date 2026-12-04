import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CUSTOMER_AVATARS,
  CUSTOMER_COLORS,
  CUSTOMER_NAMES,
  DIFFICULTY_CONFIGS,
  INITIAL_LIVES,
  MAX_QUEUE_VISIBLE,
  loadBestScore,
  saveBestScore,
} from '../config/gameConfig';
import { Queue } from '../dsa/CustomerQueue';
import { QuestionDeck } from '../dsa/questionBank';
import type { Customer, Difficulty, DSAQuestion, GameStats, Screen } from '../types/game';
import { soundEngine } from '../utils/sound';

export interface AnswerFeedback {
  type: 'correct' | 'wrong';
  selectedIndex: number;
  message: string;
}

export interface QueueEvent {
  type: 'ENQUEUE' | 'DEQUEUE';
  customerId: string;
  customerName: string;
  reason?: 'ticket_sold' | 'angry_left' | 'arrived';
  seq: number;
}

export function useTicketCounterGame() {
  const [screen, setScreen] = useState<Screen>('home');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [customCustomerCount, setCustomCustomerCount] = useState<number>(
    DIFFICULTY_CONFIGS.medium.customerCount
  );
  const [bestScore, setBestScore] = useState<number>(() => loadBestScore());
  const [isNewBest, setIsNewBest] = useState(false);

  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  // Live gameplay state
  const [queueSnapshot, setQueueSnapshot] = useState<Customer[]>([]);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [score, setScore] = useState(0);
  const [ticketsSold, setTicketsSold] = useState(0);
  const [angryDepartures, setAngryDepartures] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(DIFFICULTY_CONFIGS.medium.customerCount);
  const [isVictory, setIsVictory] = useState(false);
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [lastQueueEvent, setLastQueueEvent] = useState<QueueEvent | null>(null);

  // Visual animation triggers
  const [ticketIssuing, setTicketIssuing] = useState(false);
  const [scoreDelta, setScoreDelta] = useState<number | null>(null);
  const [heartLostPulse, setHeartLostPulse] = useState(false);

  // Core DSA structures
  const queueRef = useRef<Queue<Customer>>(new Queue<Customer>());
  const deckRef = useRef<QuestionDeck>(new QuestionDeck());

  // Mutable refs for accurate timer/async callbacks without stale closures
  const screenRef = useRef<Screen>('home');
  const isPausedRef = useRef(false);
  const transitioningRef = useRef(false);
  const spawnedCountRef = useRef(0);
  const totalCustomersRef = useRef(DIFFICULTY_CONFIGS.medium.customerCount);
  const livesRef = useRef(INITIAL_LIVES);
  const scoreRef = useRef(0);
  const ticketsSoldRef = useRef(0);
  const angryDeparturesRef = useRef(0);
  const eventSeqRef = useRef(0);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const clearPendingTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timeoutsRef.current = timeoutsRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const syncQueueSnapshot = useCallback(() => {
    setQueueSnapshot(queueRef.current.toArray());
  }, []);

  const emitQueueEvent = useCallback(
    (type: 'ENQUEUE' | 'DEQUEUE', customer: Customer, reason: QueueEvent['reason']) => {
      eventSeqRef.current += 1;
      setLastQueueEvent({
        type,
        customerId: customer.id,
        customerName: customer.name,
        reason,
        seq: eventSeqRef.current,
      });
    },
    []
  );

  const createCustomer = useCallback((indexNumber: number): Customer => {
    const q = deckRef.current.draw();
    const idNum = String(indexNumber).padStart(2, '0');
    return {
      id: `C-${idNum}`,
      name: CUSTOMER_NAMES[(indexNumber - 1) % CUSTOMER_NAMES.length],
      avatar: CUSTOMER_AVATARS[(indexNumber - 1) % CUSTOMER_AVATARS.length],
      color: CUSTOMER_COLORS[(indexNumber - 1) % CUSTOMER_COLORS.length],
      status: queueRef.current.isEmpty() ? 'being_served' : 'waiting',
      anger: 0,
      questionId: q.id,
    };
  }, []);

  const enqueueNextCustomer = useCallback(
    (playSfx = true): boolean => {
      if (spawnedCountRef.current >= totalCustomersRef.current) {
        return false;
      }
      if (queueRef.current.size() >= MAX_QUEUE_VISIBLE) {
        return false;
      }
      spawnedCountRef.current += 1;
      const newCustomer = createCustomer(spawnedCountRef.current);
      queueRef.current.enqueue(newCustomer);
      syncQueueSnapshot();
      emitQueueEvent('ENQUEUE', newCustomer, 'arrived');
      if (playSfx) {
        soundEngine.playEnqueue();
      }
      return true;
    },
    [createCustomer, emitQueueEvent, syncQueueSnapshot]
  );

  const finishGame = useCallback(
    (victory: boolean) => {
      if (screenRef.current !== 'playing') return;
      clearPendingTimeouts();
      transitioningRef.current = false;
      setIsVictory(victory);
      setScreen('result');
      screenRef.current = 'result';

      const prevBest = loadBestScore();
      const finalScore = scoreRef.current;
      const updatedBest = saveBestScore(finalScore);
      setBestScore(updatedBest);
      setIsNewBest(finalScore > 0 && finalScore > prevBest);

      if (victory) {
        soundEngine.playVictory();
      } else {
        soundEngine.playGameOver();
      }
    },
    [clearPendingTimeouts]
  );

  const triggerAngryDeparture = useCallback(() => {
    if (transitioningRef.current || screenRef.current !== 'playing') return;
    const front = queueRef.current.peek();
    if (!front) return;

    transitioningRef.current = true;
    queueRef.current.updateFront((c) => ({
      ...c,
      anger: 100,
      status: 'leaving_angry',
    }));
    syncQueueSnapshot();

    setFeedback({
      type: 'wrong',
      selectedIndex: -1,
      message: `${front.name} (${front.id}) lost patience and left angrily! -1 Life`,
    });
    setHeartLostPulse(true);
    soundEngine.playAngryLeave();

    scheduleTimeout(() => {
      setHeartLostPulse(false);
    }, 650);

    scheduleTimeout(() => {
      if (screenRef.current !== 'playing') return;
      const removed = queueRef.current.dequeue();
      if (removed) {
        emitQueueEvent('DEQUEUE', removed, 'angry_left');
      }
      // Mark new front as being_served
      queueRef.current.updateFront((c) => ({ ...c, status: 'being_served' }));
      syncQueueSnapshot();

      const nextLives = Math.max(0, livesRef.current - 1);
      livesRef.current = nextLives;
      setLives(nextLives);

      const nextAngry = angryDeparturesRef.current + 1;
      angryDeparturesRef.current = nextAngry;
      setAngryDepartures(nextAngry);

      setFeedback(null);
      transitioningRef.current = false;

      if (nextLives <= 0) {
        finishGame(false);
        return;
      }

      const processed = ticketsSoldRef.current + nextAngry;
      if (processed >= totalCustomersRef.current) {
        finishGame(true);
        return;
      }

      if (queueRef.current.isEmpty() && spawnedCountRef.current < totalCustomersRef.current) {
        enqueueNextCustomer(true);
      }
    }, 650);
  }, [emitQueueEvent, enqueueNextCustomer, finishGame, scheduleTimeout, syncQueueSnapshot]);

  const startGame = useCallback(
    (selectedDifficulty?: Difficulty, customerOverride?: number) => {
      clearPendingTimeouts();
      const activeDiff = selectedDifficulty ?? difficulty;
      const config = DIFFICULTY_CONFIGS[activeDiff];
      const totalCust = customerOverride ?? customCustomerCount ?? config.customerCount;

      if (selectedDifficulty) {
        setDifficulty(selectedDifficulty);
      }

      queueRef.current.clear();
      deckRef.current.reset();

      spawnedCountRef.current = 0;
      totalCustomersRef.current = totalCust;
      setTotalCustomers(totalCust);
      livesRef.current = INITIAL_LIVES;
      scoreRef.current = 0;
      ticketsSoldRef.current = 0;
      angryDeparturesRef.current = 0;
      transitioningRef.current = false;

      setLives(INITIAL_LIVES);
      setScore(0);
      setTicketsSold(0);
      setAngryDepartures(0);
      setElapsedSeconds(0);
      setQuestionsAnswered(0);
      setIsVictory(false);
      setIsNewBest(false);
      setIsPaused(false);
      setFeedback(null);
      setTicketIssuing(false);
      setScoreDelta(null);
      setHeartLostPulse(false);
      setLastQueueEvent(null);

      // Enqueue initial batch into FIFO queue
      const initialBatch = Math.min(4, totalCust);
      for (let i = 0; i < initialBatch; i += 1) {
        enqueueNextCustomer(false);
      }

      setScreen('playing');
      screenRef.current = 'playing';
      soundEngine.playClick();
    },
    [clearPendingTimeouts, customCustomerCount, difficulty, enqueueNextCustomer]
  );

  const selectDifficulty = useCallback((diff: Difficulty) => {
    setDifficulty(diff);
    setCustomCustomerCount(DIFFICULTY_CONFIGS[diff].customerCount);
    soundEngine.playClick();
  }, []);

  const togglePause = useCallback(() => {
    if (screenRef.current !== 'playing') return;
    setIsPaused((prev) => {
      const next = !prev;
      isPausedRef.current = next;
      return next;
    });
    soundEngine.playClick();
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playClick();
      return next;
    });
  }, []);

  const goHome = useCallback(() => {
    clearPendingTimeouts();
    transitioningRef.current = false;
    setIsPaused(false);
    setFeedback(null);
    setScreen('home');
    screenRef.current = 'home';
    soundEngine.playClick();
  }, [clearPendingTimeouts]);

  const submitAnswer = useCallback(
    (optionIndex: number) => {
      if (
        screenRef.current !== 'playing' ||
        isPausedRef.current ||
        transitioningRef.current
      ) {
        return;
      }

      const front = queueRef.current.peek();
      if (!front) return;

      const question = QuestionDeck.findById(front.questionId);
      if (!question) return;

      const config = DIFFICULTY_CONFIGS[difficulty];

      if (optionIndex === question.correctIndex) {
        transitioningRef.current = true;

        const calmBonus = Math.round(((100 - front.anger) / 100) * 50);
        const pointsEarned = config.pointsPerTicket + calmBonus;

        queueRef.current.updateFront((c) => ({
          ...c,
          status: 'leaving_happy',
        }));
        syncQueueSnapshot();

        setFeedback({
          type: 'correct',
          selectedIndex: optionIndex,
          message: `Ticket Sold! ${question.explanation}`,
        });
        setTicketIssuing(true);
        setScoreDelta(pointsEarned);

        const nextScore = scoreRef.current + pointsEarned;
        scoreRef.current = nextScore;
        setScore(nextScore);

        soundEngine.playTicketSold();

        scheduleTimeout(() => {
          setTicketIssuing(false);
          setScoreDelta(null);
        }, 700);

        scheduleTimeout(() => {
          if (screenRef.current !== 'playing') return;
          const removed = queueRef.current.dequeue();
          if (removed) {
            emitQueueEvent('DEQUEUE', removed, 'ticket_sold');
          }
          queueRef.current.updateFront((c) => ({ ...c, status: 'being_served' }));
          syncQueueSnapshot();

          const nextSold = ticketsSoldRef.current + 1;
          ticketsSoldRef.current = nextSold;
          setTicketsSold(nextSold);
          setQuestionsAnswered((prev) => prev + 1);
          setFeedback(null);
          transitioningRef.current = false;

          const processed = nextSold + angryDeparturesRef.current;
          if (processed >= totalCustomersRef.current) {
            finishGame(true);
            return;
          }

          if (queueRef.current.isEmpty() && spawnedCountRef.current < totalCustomersRef.current) {
            enqueueNextCustomer(true);
          }
        }, 720);
      } else {
        // Wrong answer: increase anger immediately, player can try again
        soundEngine.playWrongAnswer();
        const nextAnger = Math.min(100, front.anger + config.wrongAnswerPenalty);
        queueRef.current.updateFront((c) => ({
          ...c,
          anger: nextAnger,
        }));
        syncQueueSnapshot();

        if (nextAnger >= 100) {
          triggerAngryDeparture();
        } else {
          setFeedback({
            type: 'wrong',
            selectedIndex: optionIndex,
            message: `Wrong answer! ${front.name}'s anger jumped +${config.wrongAnswerPenalty}%. Try again!`,
          });
        }
      }
    },
    [
      difficulty,
      emitQueueEvent,
      enqueueNextCustomer,
      finishGame,
      scheduleTimeout,
      syncQueueSnapshot,
      triggerAngryDeparture,
    ]
  );

  // Main game tick: timer + front customer anger meter + gradual rear ENQUEUE
  useEffect(() => {
    if (screen !== 'playing' || isPaused) {
      return undefined;
    }

    const config = DIFFICULTY_CONFIGS[difficulty];
    let subTicks = 0;

    const intervalId = window.setInterval(() => {
      if (screenRef.current !== 'playing' || isPausedRef.current) return;

      subTicks += 1;
      if (subTicks % 10 === 0) {
        setElapsedSeconds((prev) => prev + 1);
      }

      // Periodically enqueue arriving customers at REAR if space in visible queue
      if (
        subTicks % 32 === 0 &&
        spawnedCountRef.current < totalCustomersRef.current &&
        queueRef.current.size() < MAX_QUEUE_VISIBLE
      ) {
        enqueueNextCustomer(true);
      }

      // Increase anger of front customer continuously
      if (!transitioningRef.current) {
        const front = queueRef.current.peek();
        if (front && front.status === 'being_served') {
          const nextAnger = Math.min(100, front.anger + config.angerPerSecond * 0.1);
          if (nextAnger >= 100) {
            triggerAngryDeparture();
          } else {
            queueRef.current.updateFront((c) => ({
              ...c,
              anger: nextAnger,
            }));
            syncQueueSnapshot();
          }
        }
      }
    }, 100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [difficulty, enqueueNextCustomer, isPaused, screen, syncQueueSnapshot, triggerAngryDeparture]);

  // Cleanup all timeouts on unmount
  useEffect(() => {
    return () => {
      clearPendingTimeouts();
    };
  }, [clearPendingTimeouts]);

  const frontCustomer = queueSnapshot[0] ?? null;
  const currentQuestion: DSAQuestion | null = frontCustomer
    ? QuestionDeck.findById(frontCustomer.questionId) ?? null
    : null;

  const customersRemaining = Math.max(
    0,
    totalCustomers - (ticketsSold + angryDepartures)
  );

  const stats: GameStats = {
    score,
    ticketsSold,
    angryDepartures,
    lives,
    elapsedSeconds,
    questionsAnswered,
    totalCustomers,
    isVictory,
  };

  return {
    screen,
    difficulty,
    customCustomerCount,
    setCustomCustomerCount,
    selectDifficulty,
    bestScore,
    isNewBest,
    isPaused,
    soundEnabled,
    showHowToPlay,
    setShowHowToPlay,
    queueSnapshot,
    frontCustomer,
    currentQuestion,
    customersRemaining,
    stats,
    feedback,
    lastQueueEvent,
    ticketIssuing,
    scoreDelta,
    heartLostPulse,
    startGame,
    togglePause,
    toggleSound,
    goHome,
    submitAnswer,
  };
}
