import React, { useState } from 'react';
import './CSS/count.css';

const Count = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  const decrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h2 className="counter-title">Counter</h2>
      <p className="counter-display">{count}</p>
      <div className="counter-controls">
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
      </div>
      <button onClick={reset} className="reset-button">Reset</button>
    </div>
  );
};

export default Count;
