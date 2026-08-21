import { useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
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

  // Initialize state to track visibility (true = visible, false = hidden)
  const [isVisible, setIsVisible] = useState(true);

  // Define handler function to flip the boolean value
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

  // Create a reference container initialized to null
  const inputRef = useRef(null);

  // Define the click handler function
  const handleFocus = () => {
    // Access the raw DOM element and apply focus
    inputRef.current.focus();
  };

  const [user, setUser] = useState({
    name: "Monib",
    age: 25
  });

  const changeName = () => {
    setUser({
      ...user,
      name: "Alex"
    });
  };

  useEffect(() => {
    console.log('Component Loaded');
  }, []); // Empty array ensures this runs only once on mount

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
        {/* Render the Show/Hide button */}
        <button onClick={toggleVisibility}>
          Show/Hide
        </button>

        {/* Conditionally render the text using short-circuit evaluation */}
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

      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>React useRef Focus Demo</h1>

        {/* Bind the ref container to the HTML input element */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Click the button to focus me..."
          style={{ padding: '8px', marginRight: '10px', fontSize: '16px' }}
        />

        {/* Trigger the handleFocus function on click */}
        <button
          onClick={handleFocus}
          style={{ padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}
        >
          Focus Input
        </button>
      </div>

      <div>
        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
        <button onClick={changeName}>Change Name</button>
      </div>

      <div>
        <h1>Welcome to React</h1>
      </div>
    </div>
  );
};

export default App;