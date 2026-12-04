import React from 'react';
import type { QueueEvent } from '../hooks/useTicketCounterGame';
import type { Customer } from '../types/game';
import { CustomerCard } from './CustomerCard';
import { TicketBoothCounter } from './TheatreIllustrations';

interface TheatreQueueStageProps {
  queue: Customer[];
  ticketIssuing: boolean;
  lastQueueEvent: QueueEvent | null;
  customersRemaining: number;
}

export const TheatreQueueStage: React.FC<TheatreQueueStageProps> = ({
  queue,
  ticketIssuing,
  lastQueueEvent,
  customersRemaining,
}) => {
  const frontCustomer = queue[0];
  const isAngryMoment = frontCustomer?.status === 'leaving_angry' || (frontCustomer?.anger ?? 0) >= 80;

  return (
    <section className="theatre-stage-card" aria-label="Theatre and Customer Queue">
      <div className="stage-header">
        <div className="stage-title-group">
          <span className="dsa-pill">FIFO QUEUE</span>
          <h2>Theatre Ticket Queue</h2>
        </div>

        <div className="queue-telemetry">
          <span className="telemetry-chip">
            In Queue: <strong>{queue.length}</strong>
          </span>
          <span className="telemetry-chip">
            Total Left: <strong>{customersRemaining}</strong>
          </span>
          {lastQueueEvent && (
            <span
              key={lastQueueEvent.seq}
              className={`queue-op-badge ${
                lastQueueEvent.type === 'ENQUEUE' ? 'op-enqueue' : 'op-dequeue'
              }`}
            >
              {lastQueueEvent.type === 'ENQUEUE'
                ? `ENQUEUE → REAR (${lastQueueEvent.customerId})`
                : `DEQUEUE ← FRONT (${lastQueueEvent.customerId})`}
            </span>
          )}
        </div>
      </div>

      <div className="theatre-floor">
        {/* Ticket Counter at Front */}
        <TicketBoothCounter ticketIssuing={ticketIssuing} isAngryMoment={isAngryMoment} />

        {/* Velvet Rope / Queue Lane */}
        <div className="queue-lane" role="list" aria-label="Customer FIFO Queue">
          {queue.length === 0 ? (
            <div className="queue-empty-state">
              Next customer approaching the counter...
            </div>
          ) : (
            queue.map((customer, index) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                isFront={index === 0}
                isRear={index === queue.length - 1}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};
