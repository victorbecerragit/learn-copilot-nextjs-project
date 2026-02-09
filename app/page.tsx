'use client';

import { useState, useEffect } from 'react';
import PomodoroTimer from '@/components/PomodoroTimer';

export default function Home() {
  const [workLength, setWorkLength] = useState(25);
  const [breakLength, setBreakLength] = useState(5);
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(25 * 60);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Switch sessions
            setIsWorkSession(!isWorkSession);
            return isWorkSession ? breakLength * 60 : workLength * 60;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, isWorkSession, workLength, breakLength]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setIsWorkSession(true);
    setTimeRemaining(workLength * 60);
  };

  const handleIncreaseWork = () => {
    if (!isRunning) setWorkLength(workLength + 1);
  };
  const handleDecreaseWork = () => {
    if (!isRunning && workLength > 1) setWorkLength(workLength - 1);
  };

  const handleIncreaseBreak = () => {
    if (!isRunning) setBreakLength(breakLength + 1);
  };
  const handleDecreaseBreak = () => {
    if (!isRunning && breakLength > 1) setBreakLength(breakLength - 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-2">
      <PomodoroTimer
        workLength={workLength}
        breakLength={breakLength}
        isRunning={isRunning}
        isWorkSession={isWorkSession}
        timeRemaining={timeRemaining}
        onStart={handleStart}
        onStop={handleStop}
        onReset={handleReset}
        onIncreaseWork={handleIncreaseWork}
        onDecreaseWork={handleDecreaseWork}
        onIncreaseBreak={handleIncreaseBreak}
        onDecreaseBreak={handleDecreaseBreak}
      />
    </div>
  );
}
