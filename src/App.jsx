import { useState } from 'react';
import './App.css';

function App() {
  // Initialize state with a default value of 0
  const [count, setCount] = useState(0);

  // Function to handle the increment action
  const handleIncrease = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Function to handle the decrement action
  const handleDecrease = () => {
    setCount(prevCount => prevCount - 1);
  };

  // 1. Initialize state to track visibility (true = visible, false = hidden)
  const [isVisible, setIsVisible] = useState(true);

  // 2. Define handler function to flip the boolean value
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="counter-container">
      <h1>React Counter</h1>

      {/* Display the current count state */}
      <div className="counter-display">{count}</div>

      <div className="button-group">
        {/* Decrease Button */}
        <button className="btn btn-decrease" onClick={handleDecrease}>
          Decrease
        </button>

        {/* Increase Button */}
        <button className="btn btn-increase" onClick={handleIncrease}>
          Increase
        </button>
      </div>

      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        {/* 3. Render the Show/Hide button */}
        <button onClick={toggleVisibility}>
          Show/Hide
        </button>

        {/* 4. Conditionally render the text using short-circuit evaluation */}
        {isVisible && <h1>Hello React</h1>}
      </div>
    </div>
  );
};

export default App;