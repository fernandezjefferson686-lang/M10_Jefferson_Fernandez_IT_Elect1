import React, { useState } from 'react';
import './CSS/changecolor.css';

const colors = [ 'blue', 'red', 'green', 'yellow', 'purple'];

const ChangeColor = () => {
  const [currentColorIndex, setCurrentColorIndex] = useState(0);

  const changeColor = () => {
    setCurrentColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
  };

  const backgroundColor = colors[currentColorIndex];

  return (
    <div className="color-changer-container">
      <h2 className="color-changer-title">Color Changer</h2>
      <div className="color-box" style={{ backgroundColor }}>
        <span className="color-hex">{backgroundColor}</span>
      </div>
      <button className="change-color-button" onClick={changeColor}>
        Change Color
      </button>
    </div>
  );
};

export default ChangeColor;
