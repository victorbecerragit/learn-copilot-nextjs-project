// This component is responsible for rendering the main Pomodoro timer interface, including the work and break length settings, controls for starting/stopping/resetting the timer, and any alerts or notifications related to the timer's state.
// It receives props for the current work and break lengths, whether the timer is running, and functions to handle starting, stopping, resetting, and adjusting the lengths of the work and break sessions.
// The component uses the Controls, Alert, and LengthSetting components to build the user interface for the Pomodoro timer. It also displays an alert when the timer is running to inform the user of the current state.
// The default session lengths are set to 25 minutes for work and 5 minutes for break, but these can be adjusted by the user through the LengthSetting components.

'use client';
import React, { useCallback } from 'react';
import Controls from './Controls';
import Alert from './Alert';
import LengthSetting from './LengthSetting';
import TimerDisplay from './TimerDisplay';

interface PomodoroTimerProps {
  workLength: number;
  breakLength: number;
  isRunning: boolean;
  isWorkSession: boolean;
  timeRemaining: number;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onIncreaseWork: () => void;
  onDecreaseWork: () => void;
  onIncreaseBreak: () => void;
  onDecreaseBreak: () => void;
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = React.memo(
  ({
    workLength,
    breakLength,
    isRunning,
    isWorkSession,
    timeRemaining,
    onStart,
    onStop,
    onReset,
    onIncreaseWork,
    onDecreaseWork,
    onIncreaseBreak,
    onDecreaseBreak,
  }) => {
    const alertMessage = useCallback(
      () => isRunning
        ? (isWorkSession ? 'Work session in progress - Stay focused!' : 'Break time - Take a rest!')
        : '',
      [isRunning, isWorkSession]
    );

    return (
      <div className="pomodoro-timer">
        <h1 className="text-2xl font-bold mb-8 text-center">Pomodoro Timer</h1>

        <TimerDisplay 
          timeRemaining={timeRemaining}
          isWorkSession={isWorkSession}
        />

        <div className="flex justify-around mb-6">
          <LengthSetting 
            title="Work Length"
            length={workLength}
            onIncrease={onIncreaseWork}
            onDecrease={onDecreaseWork}
            isDisabled={isRunning}
          />
          <LengthSetting 
            title="Break Length"
            length={breakLength}
            onIncrease={onIncreaseBreak}
            onDecrease={onDecreaseBreak}
            isDisabled={isRunning}
          />
        </div>

        <Controls 
          isRunning={isRunning}
          onStart={onStart}
          onStop={onStop}
          onReset={onReset}
        />

        {isRunning && (
          <Alert 
            type="info" 
            message={alertMessage()} 
            onClose={() => {}}
          />
        )}
      </div>
    );
  }
);

PomodoroTimer.displayName = 'PomodoroTimer';

export default PomodoroTimer;