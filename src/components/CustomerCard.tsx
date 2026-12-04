import React from 'react';
import type { Customer } from '../types/game';
import { CustomerAvatar } from './TheatreIllustrations';

interface CustomerCardProps {
  customer: Customer;
  isFront: boolean;
  isRear: boolean;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({
  customer,
  isFront,
  isRear,
}) => {
  const angerRounded = Math.round(customer.anger);
  const angerLevelClass =
    angerRounded >= 75
      ? 'anger-critical'
      : angerRounded >= 45
        ? 'anger-warning'
        : 'anger-calm';

  const statusClass =
    customer.status === 'leaving_happy'
      ? 'customer-leave-happy'
      : customer.status === 'leaving_angry'
        ? 'customer-leave-angry'
        : 'customer-enter';

  return (
    <div
      className={`customer-card ${isFront ? 'is-front' : ''} ${statusClass}`}
      data-customer-id={customer.id}
    >
      {/* Pointer Badges */}
      <div className="pointer-badges">
        {isFront && <span className="pointer-badge badge-front">FRONT</span>}
        {isRear && <span className="pointer-badge badge-rear">REAR</span>}
      </div>

      {/* Customer ID & Name */}
      <div className="customer-meta">
        <span className="customer-id">{customer.id}</span>
        <span className="customer-name">{customer.name}</span>
      </div>

      {/* Cartoon Avatar */}
      <div className={`customer-avatar-wrap ${isFront && angerRounded >= 75 ? 'shake-mild' : ''}`}>
        <CustomerAvatar
          variant={customer.avatar}
          color={customer.color}
          anger={customer.anger}
          status={customer.status}
        />
        {customer.status === 'leaving_happy' && (
          <span className="status-bubble bubble-happy">🎟️ Yay!</span>
        )}
        {customer.status === 'leaving_angry' && (
          <span className="status-bubble bubble-angry">💢 Hmph!</span>
        )}
      </div>

      {/* Anger Meter */}
      <div className="anger-meter-container" title={`Anger: ${angerRounded}%`}>
        <div className="anger-meter-header">
          <span>Anger</span>
          <span className={`anger-pct ${angerLevelClass}`}>{angerRounded}%</span>
        </div>
        <div className="anger-bar-track">
          <div
            className={`anger-bar-fill ${angerLevelClass}`}
            style={{ width: `${Math.min(100, Math.max(0, customer.anger))}%` }}
          />
        </div>
      </div>
    </div>
  );
};
