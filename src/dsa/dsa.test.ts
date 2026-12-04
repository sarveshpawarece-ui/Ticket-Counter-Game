import { describe, expect, it } from 'vitest';
import { Queue } from './CustomerQueue';
import { QUESTION_BANK, QuestionDeck } from './questionBank';
import type { DSATopic } from '../types/game';

describe('CustomerQueue (FIFO)', () => {
  it('enqueues at rear and dequeues from front in strict FIFO order', () => {
    const q = new Queue<string>();
    expect(q.isEmpty()).toBe(true);
    expect(q.size()).toBe(0);

    q.enqueue('C-01');
    q.enqueue('C-02');
    q.enqueue('C-03');

    expect(q.isEmpty()).toBe(false);
    expect(q.size()).toBe(3);
    expect(q.peek()).toBe('C-01');
    expect(q.rear()).toBe('C-03');
    expect(q.toArray()).toEqual(['C-01', 'C-02', 'C-03']);

    expect(q.dequeue()).toBe('C-01');
    expect(q.peek()).toBe('C-02');
    expect(q.size()).toBe(2);

    expect(q.dequeue()).toBe('C-02');
    expect(q.dequeue()).toBe('C-03');
    expect(q.dequeue()).toBeUndefined();
    expect(q.isEmpty()).toBe(true);
    expect(q.rear()).toBeUndefined();
  });

  it('updates front element without breaking FIFO order', () => {
    const q = new Queue<{ id: string; anger: number }>();
    q.enqueue({ id: 'C-01', anger: 0 });
    q.enqueue({ id: 'C-02', anger: 0 });

    const updated = q.updateFront((front) => ({ ...front, anger: 45 }));
    expect(updated).toBe(true);
    expect(q.peek()).toEqual({ id: 'C-01', anger: 45 });
    expect(q.rear()).toEqual({ id: 'C-02', anger: 0 });
  });
});

describe('DSA Question Bank (Array)', () => {
  it('contains at least 30 questions covering all 10 required topics', () => {
    expect(QUESTION_BANK.length).toBeGreaterThanOrEqual(30);

    const requiredTopics: DSATopic[] = [
      'Stack',
      'Queue',
      'Array',
      'Linked List',
      'Searching',
      'Sorting',
      'Hashing',
      'Graph',
      'Tree',
      'Time Complexity',
    ];

    const presentTopics = new Set(QUESTION_BANK.map((q) => q.topic));
    for (const topic of requiredTopics) {
      expect(presentTopics.has(topic)).toBe(true);
    }

    for (const q of QUESTION_BANK) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThanOrEqual(3);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it('draws questions randomly without repeating until the array is exhausted', () => {
    const deck = new QuestionDeck(QUESTION_BANK);
    const seenIds = new Set<string>();

    for (let i = 0; i < QUESTION_BANK.length; i += 1) {
      const q = deck.draw();
      expect(seenIds.has(q.id)).toBe(false);
      seenIds.add(q.id);
    }

    expect(seenIds.size).toBe(QUESTION_BANK.length);
    // Next draw reshuffles and returns a valid question
    const nextQ = deck.draw();
    expect(QUESTION_BANK.some((q) => q.id === nextQ.id)).toBe(true);
  });
});
