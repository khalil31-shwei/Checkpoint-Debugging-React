import React, { useState } from 'react';
import './App.css';
import Counter from './Counter';
import UserProfile from './UserProfile';

function App() {
  const [userData] = useState({
    name: "John Doe",
    email: "john@example.com"
  });

  return (
    <div className="App">
      <h1>React Debugging Checkpoint</h1>
      <p>Debug the following components using React Developer Tools.</p>

      {/* 
        BUG: Passing 'data' instead of 'user'. 
        Warning: This will cause the app to crash (White screen of death) or show an error overlay.
      */}
      <UserProfile data={userData} />

      <Counter />
    </div>
  );
}

export default App;
