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

  // Tracks the real-time value as the user types
  const [inputValue, setInputValue] = useState('');

  // Tracks the snapshot value to display on the screen after clicking the button
  const [displayedValue, setDisplayedValue] = useState('');

  // Handles updating the display state when the button is clicked
  const handleButtonClick = () => {
    setDisplayedValue(inputValue);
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

      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Input Value Display</h1>

        {/* Container for input and button */}
        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Type something..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ padding: '8px', marginRight: '8px', fontSize: '16px' }}
          />

          <button
            onClick={handleButtonClick}
            style={{ padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}
          >
            Display Value
          </button>
        </div>

        {/* Screen area where the text displays after clicking */}
        <div style={{ marginTop: '20px', fontSize: '18px', fontWeight: 'bold' }}>
          {displayedValue && <p>Submitted Value: {displayedValue}</p>}
        </div>
      </div>
    </div>
  );
};

export default App;