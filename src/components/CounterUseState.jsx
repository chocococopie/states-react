import React, { useState, useEffect } from 'react';

function CounterUseState() {
const [count, setCount] = useState(() => {
  try {
    const saved = localStorage.getItem('count');
    if (saved === null) return 0;

    const parsed = JSON.parse(saved);
    if (typeof parsed !== 'number') return 0;
    return parsed;
  } catch (error) {
    console.error("Error loading from localStorage:", error);
    return 0;
  }
});


  useEffect(() => {
    localStorage.setItem('count', JSON.stringify(count));
  }, [count]);

  return (
    <div>
      <h3>{count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default CounterUseState;
