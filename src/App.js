

import React from 'react';
import './CSS/App.css';

import Count from './count';
import ChangeColor from './changecolor';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        
        <h1>ACTIVITY 5</h1>
      </header>
      <main className="App-main">
        <Count />
        <ChangeColor />
      </main>
    </div>
  );
}

export default App;
