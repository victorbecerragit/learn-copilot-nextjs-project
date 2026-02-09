/*
* NextJS TS Controls component
*
* This component displays a set of control buttons for the Pomodoro timer.
* It includes Start, Stop, and Reset buttons with appropriate active/disabled states.
* The component accepts the following props:
* - isRunning: A boolean indicating whether the timer is currently running
* - onStart: A function to call when the start button is clicked
* - onStop: A function to call when the stop button is clicked
* - onReset: A function to call when the reset button is clicked
*
* Example usage:
* <Controls isRunning={false} onStart={() => {}} onStop={() => {}} onReset={() => {}} />
*/

import React from 'react';
import Button from './Button';

interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
}

interface ControlButton {
  label: string;
  variant: 'primary' | 'secondary' | 'danger';
  disabled: boolean;
  onClick: () => void;
}

const Controls: React.FC<ControlsProps> = React.memo(
  ({ isRunning, onStart, onStop, onReset }) => {
    const buttons: ControlButton[] = [
      { label: 'Start', variant: 'primary', disabled: isRunning, onClick: onStart },
      { label: 'Stop', variant: 'danger', disabled: !isRunning, onClick: onStop },
      { label: 'Reset', variant: 'secondary', disabled: isRunning, onClick: onReset },
    ];

    return (
      <div className="flex justify-center space-x-4">
        {buttons.map((btn) => (
          <Button
            key={btn.label}
            label={btn.label}
            onClick={btn.onClick}
            variant={btn.variant}
            disabled={btn.disabled}
          />
        ))}
      </div>
    );
  }
);

Controls.displayName = 'Controls';

export default Controls;