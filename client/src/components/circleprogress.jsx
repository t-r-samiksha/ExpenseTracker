import React from 'react';
import '../styles/circleprogress.css';

const CircularProgress = ({ percentage }) => {
  const degree = (percentage / 100) * 360;

  return (
    <div className="circular-progress-container">
      <div
        className="circular-progress"
        style={{
          background: `conic-gradient(#93abfa ${degree}deg,rgb(226, 231, 240) ${degree}deg)`,
        }}
      >
        <div className="circular-label">{percentage}%</div>
      </div>
    </div>
  );
};

export default CircularProgress;
