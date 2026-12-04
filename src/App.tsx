import { Play, RotateCcw, Home } from 'lucide-react';
import { GameDashboard } from './components/GameDashboard';
import { HomeScreen } from './components/HomeScreen';
import { HowToPlayModal } from './components/HowToPlayModal';
import { QuestionPanel } from './components/QuestionPanel';
import { ResultScreen } from './components/ResultScreen';
import { TheatreQueueStage } from './components/TheatreQueueStage';
import { useTicketCounterGame } from './hooks/useTicketCounterGame';

export function App() {
  const game = useTicketCounterGame();

  return (
    <div className="app-shell">
      {game.screen === 'home' && (
        <HomeScreen
          bestScore={game.bestScore}
          difficulty={game.difficulty}
          customerCount={game.customCustomerCount}
          onSelectDifficulty={game.selectDifficulty}
          onChangeCustomerCount={game.setCustomCustomerCount}
          onPlay={() => game.startGame()}
          onOpenHowToPlay={() => game.setShowHowToPlay(true)}
        />
      )}

      {game.screen === 'playing' && (
        <main className="gameplay-layout">
          {/* Section C: Game Dashboard */}
          <GameDashboard
            lives={game.stats.lives}
            score={game.stats.score}
            scoreDelta={game.scoreDelta}
            heartLostPulse={game.heartLostPulse}
            ticketsSold={game.stats.ticketsSold}
            customersRemaining={game.customersRemaining}
            elapsedSeconds={game.stats.elapsedSeconds}
            questionNumber={game.stats.questionsAnswered + 1}
            isPaused={game.isPaused}
            soundEnabled={game.soundEnabled}
            onTogglePause={game.togglePause}
            onRestart={() => game.startGame()}
            onToggleSound={game.toggleSound}
            onGoHome={game.goHome}
          />

          {/* Section A: Theatre and Customer Queue */}
          <TheatreQueueStage
            queue={game.queueSnapshot}
            ticketIssuing={game.ticketIssuing}
            lastQueueEvent={game.lastQueueEvent}
            customersRemaining={game.customersRemaining}
          />

          {/* Section B: Question Panel */}
          <QuestionPanel
            frontCustomer={game.frontCustomer}
            question={game.currentQuestion}
            questionNumber={game.stats.questionsAnswered + 1}
            feedback={game.feedback}
            isPaused={game.isPaused}
            onSubmitAnswer={game.submitAnswer}
          />

          {/* Pause Overlay */}
          {game.isPaused && (
            <div className="pause-overlay" role="dialog" aria-modal="true" aria-label="Game Paused">
              <div className="pause-card">
                <h2>GAME PAUSED</h2>
                <p>The timer and customer anger meters are frozen.</p>
                <div className="pause-actions">
                  <button type="button" className="btn-primary" onClick={game.togglePause}>
                    <Play size={18} fill="currentColor" />
                    <span>Resume</span>
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => game.startGame()}>
                    <RotateCcw size={18} />
                    <span>Restart</span>
                  </button>
                  <button type="button" className="btn-secondary" onClick={game.goHome}>
                    <Home size={18} />
                    <span>Home</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {game.screen === 'result' && (
        <ResultScreen
          stats={game.stats}
          bestScore={game.bestScore}
          isNewBest={game.isNewBest}
          onPlayAgain={() => game.startGame()}
          onGoHome={game.goHome}
        />
      )}

      <HowToPlayModal
        isOpen={game.showHowToPlay}
        onClose={() => game.setShowHowToPlay(false)}
      />
    </div>
  );
}

export default App;
