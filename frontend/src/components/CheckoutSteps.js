// components/CheckoutSteps.js

import React from 'react';

const STEPS = [
  { n: 1, label: 'Shopping cart' },
  { n: 2, label: 'Checkout details' },
  { n: 3, label: 'Order complete' },
];

function CheckoutSteps({ current }) {
  return (
    <div className="step-bar">
      {STEPS.map(function (step, idx) {
        const done   = step.n < current;
        const active = step.n === current;
        return (
          <React.Fragment key={step.n}>
            <div className={'step' + (done ? ' done' : '') + (active ? ' active' : '')}>
              <div className="step-num">
                {done ? <i className="bi bi-check-lg"></i> : step.n}
              </div>
              <span className="step-lbl">{step.label}</span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={'step-line' + (done ? ' done' : '') + (active ? ' active' : '')}></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default CheckoutSteps;
