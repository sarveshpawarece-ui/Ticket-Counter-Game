import React from 'react';
import { X } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="how-to-play-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="how-to-play-title">How to Play — Ticket Counter</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close instructions">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="instruction-step">
            <span className="step-num">1</span>
            <div>
              <strong>FIFO Customer Queue:</strong> Customers arrive at the <strong>REAR</strong> (ENQUEUE) and wait in line. You always serve the customer at the <strong>FRONT</strong> first.
            </div>
          </div>

          <div className="instruction-step">
            <span className="step-num">2</span>
            <div>
              <strong>Answer to Sell:</strong> The front customer asks a Data Structures &amp; Algorithms (DSA) question. Pick the correct option (A, B, C, or D) to sell a ticket!
            </div>
          </div>

          <div className="instruction-step">
            <span className="step-num">3</span>
            <div>
              <strong>Manage Anger:</strong> The front customer’s anger rises over time and jumps if you answer wrong. If you answer wrong, you can try again—just beat the 100% anger meter!
            </div>
          </div>

          <div className="instruction-step">
            <span className="step-num">4</span>
            <div>
              <strong>Protect Your 3 Lives:</strong> If anger hits 100%, the customer leaves angrily (DEQUEUE) and you lose 1 heart. Serve all customers before losing all 3 lives to win!
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-primary" onClick={onClose}>
            Got It, Let’s Play!
          </button>
        </div>
      </div>
    </div>
  );
};
