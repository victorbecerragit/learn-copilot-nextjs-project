// Create the timer display component
// This component will display the current time remaining in the timer.
// It will also display whether the timer is in a work or break session.
// props:
// - timeRemaining: The time remaining in the timer, in seconds
// - isWorkSession: A boolean indicating whether the timer is currently in a work session

import React from 'react';

interface TimerDisplayProps {
  timeRemaining: number;
  isWorkSession: boolean;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeRemaining, isWorkSession }) => {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="timer-display">
      <h2 className="text-xl font-bold mb-2">{isWorkSession ? 'Work Session' : 'Break Session'}</h2>
      <span className="text-3xl font-mono">{formatTime(timeRemaining)}</span>
    </div>
  );
};

export default TimerDisplay;