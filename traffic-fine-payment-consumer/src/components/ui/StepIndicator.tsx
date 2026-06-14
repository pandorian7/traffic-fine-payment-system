import React from 'react';
import type { Step } from '../../types/fine.types';

export default function StepIndicator({ step }: { step: Step }) {
  const steps: { key: Step; label: string }[] = [
    { key: 'lookup',  label: 'Find Fine'     },
    { key: 'payment', label: 'Pay'           },
    { key: 'success', label: 'Confirmation'  },
  ];

  const order: Record<Step, number> = { lookup: 0, payment: 1, success: 2 };
  const current = order[step];

  return (
    <div className="step-indicator">
      {steps.map((s, i) => (
        <div key={s.key} className="step-indicator__item" style={{ flex: 'unset' }}>
          {i > 0 && (
            <div
              className={`step-indicator__line ${current > i - 1 ? 'step-indicator__line--done' : ''}`}
              style={{ flex: 1, minWidth: 32 }}
            />
          )}
          <div
            className={[
              'step-indicator__dot',
              current === i ? 'step-indicator__dot--active' : '',
              current > i   ? 'step-indicator__dot--done'   : '',
            ].filter(Boolean).join(' ')}
          >
            {current > i ? '✓' : i + 1}
          </div>
          <span
            className={`step-indicator__label ${current === i ? 'step-indicator__label--active' : ''}`}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}
