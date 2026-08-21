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
    </div>
  );
};

export default App;