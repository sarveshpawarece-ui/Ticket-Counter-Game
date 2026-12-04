import React from 'react';
import { Award, Clock, Frown, Heart, Home, RotateCcw, Ticket, Trophy } from 'lucide-react';
import type { GameStats } from '../types/game';
import { formatTime } from '../utils/formatTime';

interface ResultScreenProps {
  stats: GameStats;
  bestScore: number;
  isNewBest: boolean;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  stats,
  bestScore,
  isNewBest,
  onPlayAgain,
  onGoHome,
}) => {
  return (
    <div className="result-container">
      <div className={`result-card ${stats.isVictory ? 'result-victory' : 'result-gameover'}`}>
        <div className="result-icon-badge">
          {stats.isVictory ? '🎉' : '🎭'}
        </div>

        <h1 className="result-heading">
          {stats.isVictory ? 'GAME COMPLETED' : 'GAME OVER'}
        </h1>

        <p className="result-subtitle">
          {stats.isVictory
            ? 'Fantastic work! You managed the theatre queue like a true DSA master.'
            : 'Too many angry customers left the counter! Brush up on DSA and try again.'}
        </p>

        {isNewBest && (
          <div className="new-best-banner">
            <Award size={18} />
            <span>NEW BEST SCORE!</span>
          </div>
        )}

        <div className="result-stats-grid">
          <div className="result-stat highlight-stat">
            <Trophy size={20} />
            <span className="r-label">Final Score</span>
            <span className="r-value">{stats.score}</span>
          </div>

          <div className="result-stat">
            <Ticket size={20} />
            <span className="r-label">Tickets Sold</span>
            <span className="r-value">{stats.ticketsSold}</span>
          </div>

          <div className="result-stat">
            <Frown size={20} />
            <span className="r-label">Left Angrily</span>
            <span className="r-value">{stats.angryDepartures}</span>
          </div>

          <div className="result-stat">
            <Heart size={20} />
            <span className="r-label">Remaining Lives</span>
            <span className="r-value">{stats.lives}</span>
          </div>

          <div className="result-stat">
            <Clock size={20} />
            <span className="r-label">Total Time</span>
            <span className="r-value">{formatTime(stats.elapsedSeconds)}</span>
          </div>

          <div className="result-stat">
            <Award size={20} />
            <span className="r-label">Best Score</span>
            <span className="r-value">{bestScore}</span>
          </div>
        </div>

        <div className="result-actions">
          <button type="button" className="btn-primary btn-play" onClick={onPlayAgain}>
            <RotateCcw size={18} />
            <span>PLAY AGAIN</span>
          </button>

          <button type="button" className="btn-secondary" onClick={onGoHome}>
            <Home size={18} />
            <span>HOME</span>
          </button>
        </div>
      </div>
    </div>
  );
};
