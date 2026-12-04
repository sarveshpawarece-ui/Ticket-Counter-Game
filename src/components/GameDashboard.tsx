import React from 'react';
import {
  Clock,
  Heart,
  Home,
  Pause,
  Play,
  RotateCcw,
  Ticket,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { INITIAL_LIVES } from '../config/gameConfig';
import { formatTime } from '../utils/formatTime';

interface GameDashboardProps {
  lives: number;
  score: number;
  scoreDelta: number | null;
  heartLostPulse: boolean;
  ticketsSold: number;
  customersRemaining: number;
  elapsedSeconds: number;
  questionNumber: number;
  isPaused: boolean;
  soundEnabled: boolean;
  onTogglePause: () => void;
  onRestart: () => void;
  onToggleSound: () => void;
  onGoHome: () => void;
}

export const GameDashboard: React.FC<GameDashboardProps> = ({
  lives,
  score,
  scoreDelta,
  heartLostPulse,
  ticketsSold,
  customersRemaining,
  elapsedSeconds,
  questionNumber,
  isPaused,
  soundEnabled,
  onTogglePause,
  onRestart,
  onToggleSound,
  onGoHome,
}) => {
  return (
    <aside className="dashboard-card" aria-label="Game Dashboard">
      <div className="dashboard-top-bar">
        <div className="brand-mini">
          <span className="brand-mini-title">TICKET COUNTER</span>
          <span className="brand-mini-sub">ANSWER TO SELL</span>
        </div>

        <div className="dashboard-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={onTogglePause}
            aria-label={isPaused ? 'Resume game' : 'Pause game'}
            title={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play size={18} /> : <Pause size={18} />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onRestart}
            aria-label="Restart game"
            title="Restart"
          >
            <RotateCcw size={18} />
            <span>Restart</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onGoHome}
            aria-label="Return to Home"
            title="Home"
          >
            <Home size={18} />
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {/* Lives */}
        <div className={`stat-tile stat-lives ${heartLostPulse ? 'heart-lost-shake' : ''}`}>
          <span className="stat-label">Lives</span>
          <div className="hearts-row" aria-label={`${lives} of ${INITIAL_LIVES} lives remaining`}>
            {Array.from({ length: INITIAL_LIVES }).map((_, idx) => {
              const alive = idx < lives;
              return (
                <Heart
                  key={idx}
                  size={24}
                  className={`heart-icon ${alive ? 'heart-alive' : 'heart-empty'}`}
                  fill={alive ? '#ef4444' : 'transparent'}
                />
              );
            })}
          </div>
        </div>

        {/* Score */}
        <div className="stat-tile stat-score">
          <span className="stat-label">
            <Trophy size={14} /> Score
          </span>
          <div className="stat-value-row">
            <span className="stat-value">{score}</span>
            {scoreDelta !== null && (
              <span className="score-pop">+{scoreDelta}</span>
            )}
          </div>
        </div>

        {/* Tickets Sold */}
        <div className="stat-tile">
          <span className="stat-label">
            <Ticket size={14} /> Tickets Sold
          </span>
          <span className="stat-value">{ticketsSold}</span>
        </div>

        {/* Customers Remaining */}
        <div className="stat-tile">
          <span className="stat-label">
            <Users size={14} /> Remaining
          </span>
          <span className="stat-value">{customersRemaining}</span>
        </div>

        {/* Timer */}
        <div className="stat-tile">
          <span className="stat-label">
            <Clock size={14} /> Timer
          </span>
          <span className="stat-value mono-val">{formatTime(elapsedSeconds)}</span>
        </div>

        {/* Question Number */}
        <div className="stat-tile">
          <span className="stat-label">Question #</span>
          <span className="stat-value">{questionNumber}</span>
        </div>
      </div>
    </aside>
  );
};
