import React from 'react';
import { HelpCircle, Play, Trophy, Users } from 'lucide-react';
import { DIFFICULTY_CONFIGS } from '../config/gameConfig';
import type { Difficulty } from '../types/game';
import { TheatreMarqueeHero } from './TheatreIllustrations';

interface HomeScreenProps {
  bestScore: number;
  difficulty: Difficulty;
  customerCount: number;
  onSelectDifficulty: (diff: Difficulty) => void;
  onChangeCustomerCount: (count: number) => void;
  onPlay: () => void;
  onOpenHowToPlay: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  bestScore,
  difficulty,
  customerCount,
  onSelectDifficulty,
  onChangeCustomerCount,
  onPlay,
  onOpenHowToPlay,
}) => {
  return (
    <div className="home-container">
      <div className="home-card">
        {/* Header */}
        <header className="home-header">
          <div className="arcade-badge">DSA EDUCATIONAL ARCADE</div>
          <h1 className="game-title">TICKET COUNTER</h1>
          <p className="game-subtitle">ANSWER TO SELL</p>
        </header>

        {/* Theatre Illustration & Best Score */}
        <div className="hero-section">
          <TheatreMarqueeHero />
          <div className="best-score-pill">
            <Trophy size={18} />
            <span>Best Score:</span>
            <strong>{bestScore}</strong>
          </div>
        </div>

        {/* Difficulty & Customer Count */}
        <div className="setup-section">
          <div className="difficulty-grid" role="radiogroup" aria-label="Select Difficulty">
            {(Object.keys(DIFFICULTY_CONFIGS) as Difficulty[]).map((key) => {
              const cfg = DIFFICULTY_CONFIGS[key];
              const active = difficulty === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectDifficulty(key)}
                  className={`diff-card ${active ? 'diff-active' : ''}`}
                >
                  <div className="diff-title-row">
                    <span className="diff-dot" style={{ backgroundColor: cfg.badgeColor }} />
                    <span className="diff-name">{cfg.label}</span>
                  </div>
                  <p className="diff-desc">{cfg.description}</p>
                </button>
              );
            })}
          </div>

          <div className="customer-count-row">
            <label htmlFor="customer-count-slider" className="count-label">
              <Users size={16} />
              <span>Customers in Shift:</span>
              <strong>{customerCount}</strong>
            </label>
            <input
              id="customer-count-slider"
              type="range"
              min={5}
              max={20}
              value={customerCount}
              onChange={(e) => onChangeCustomerCount(Number(e.target.value))}
              className="count-slider"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="home-actions">
          <button type="button" className="btn-primary btn-play" onClick={onPlay}>
            <Play size={20} fill="currentColor" />
            <span>PLAY GAME</span>
          </button>

          <button type="button" className="btn-secondary" onClick={onOpenHowToPlay}>
            <HelpCircle size={20} />
            <span>HOW TO PLAY</span>
          </button>
        </div>

        {/* Concise Game Instructions */}
        <div className="home-instructions-strip">
          <p>
            Serve customers in <strong>FIFO Queue</strong> order! Answer their DSA questions correctly
            before their <strong>Anger Meter</strong> hits 100%, or they leave angrily and cost you a life.
          </p>
        </div>
      </div>
    </div>
  );
};
