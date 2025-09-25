import React, { useState } from 'react';
import './GhostText.css';

const GhostText = () => {
  const [isSpinning, setIsSpinning] = useState(false);

  const handleClick = () => {
    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 1000);
  };

  return (
    <div className="ghost-container">
      <div className="mist"></div>
      <h1
        className={`ghost-text ${isSpinning ? 'spin' : ''}`}
        onClick={handleClick}
      >
        Ghost & Shadows
      </h1>
    </div>
  );
};

export default GhostText;