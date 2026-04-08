'use client';

import { useState, useEffect } from 'react';
import PomodoroTimer from '@/components/PomodoroTimer';

const secondsFromMinutes = (minutes: number) => minutes * 60;

export default function Home() {
  const [workLength, setWorkLength] = useState(25);
  const [breakLength, setBreakLength] = useState(5);
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(secondsFromMinutes(25));

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsWorkSession((currentSession) => !currentSession);
          return secondsFromMinutes(isWorkSession ? breakLength : workLength);
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isWorkSession, workLength, breakLength]);

  const handleStart = () => {
    setIsRunning(true);
  };
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setIsWorkSession(true);
    setTimeRemaining(secondsFromMinutes(workLength));
  };

  const handleIncreaseWork = () => {
    if (!isRunning) {
      const isAtSessionStart = isWorkSession && timeRemaining === secondsFromMinutes(workLength);
      const nextWorkLength = workLength + 1;

      setWorkLength(nextWorkLength);

      if (isAtSessionStart) {
        setTimeRemaining(secondsFromMinutes(nextWorkLength));
      }
    }
  };

  const handleDecreaseWork = () => {
    if (!isRunning && workLength > 1) {
      const isAtSessionStart = isWorkSession && timeRemaining === secondsFromMinutes(workLength);
      const nextWorkLength = workLength - 1;

      setWorkLength(nextWorkLength);

      if (isAtSessionStart) {
        setTimeRemaining(secondsFromMinutes(nextWorkLength));
      }
    }
  };

  const handleIncreaseBreak = () => {
    if (!isRunning) {
      const isAtSessionStart = !isWorkSession && timeRemaining === secondsFromMinutes(breakLength);
      const nextBreakLength = breakLength + 1;

      setBreakLength(nextBreakLength);

      if (isAtSessionStart) {
        setTimeRemaining(secondsFromMinutes(nextBreakLength));
      }
    }
  };

  const handleDecreaseBreak = () => {
    if (!isRunning && breakLength > 1) {
      const isAtSessionStart = !isWorkSession && timeRemaining === secondsFromMinutes(breakLength);
      const nextBreakLength = breakLength - 1;

      setBreakLength(nextBreakLength);

      if (isAtSessionStart) {
        setTimeRemaining(secondsFromMinutes(nextBreakLength));
      }
    }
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
