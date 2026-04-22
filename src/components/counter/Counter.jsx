'use client'
import React, { useState } from 'react';

const Counter = () => {

  const [count, setCount] = useState(0)
  console.log('counter value in counter component', count)

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Encrement</button>
    </div>
  );
};

export default Counter;