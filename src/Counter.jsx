/* eslint-disable no-const-assign */
import React, { useState } from 'react';

function Counter() {
  // Intentionally using 'let' to allow mutation attempt (which creates logic bug)
  // or 'const' which would crash. Let's use 'let' to make it a logic bug (doesn't update).
  let [count, setCount] = useState(0);

  const increment = () => {
    // BUG: count++ returns the OLD value, so setCount receives the current value (0, then 0, etc.)
    // Also modifying 'count' directly is bad practice, but with 'let' it's valid JS, just bad React.
    // The UI will likely not update or stay at 0.
    setCount(count++);
    console.log("Clicked increment. Count should be:", count);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0' }}>
      <h2>Counter Component</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default Counter;
