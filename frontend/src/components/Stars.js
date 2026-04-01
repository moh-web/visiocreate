// components/Stars.js

import React from 'react';

function Stars({ rating, size }) {
  const rounded = Math.round(rating || 0);
  const stars   = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      //
      <i key={i} className={'bi ' + (i <= rounded ? 'bi-star-fill' : 'bi-star')}
         style={size === 'lg' ? { fontSize: 16 } : {}}></i>
    );
  }
  return <span className="stars">{stars}</span>;
}

export default Stars;
