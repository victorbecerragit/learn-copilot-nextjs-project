/*
* NextJS TS LengthSetting component
*
* This component displays controls to increment/decrement work and break session lengths.
* It renders a title, the current length value, and two buttons to adjust the duration.
* The component accepts the following props:
* - title: The title of the setting (e.g., "Work Length", "Break Length")
* - length: The current length value in minutes
* - onIncrease: A function to call when the increase button is clicked
* - onDecrease: A function to call when the decrease button is clicked
* - isDisabled: Whether the buttons should be disabled
*
* Example usage:
* <LengthSetting title="Work Length" length={25} onIncrease={() => {}} onDecrease={() => {}} isDisabled={false} />
*/

import React from 'react';
import Button from './Button';

interface LengthSettingProps {
  title: string;  
  length: number;
  onIncrease: () => void;
  onDecrease: () => void;
  isDisabled: boolean;
}

const LengthSetting: React.FC<LengthSettingProps> = React.memo(
  ({ title, length, onIncrease, onDecrease, isDisabled }) => (
    <div className="flex flex-col items-center">
      <h2 className="text-lg font-bold mb-3">{title}</h2>
      <div className="flex justify-center items-center space-x-2">
        <Button 
          label="-" 
          onClick={onDecrease} 
          variant="primary" 
          disabled={isDisabled} 
        />
        <span className="text-xl font-semibold min-w-[3rem] text-center">{length}</span>
        <Button 
          label="+" 
          onClick={onIncrease} 
          variant="danger" 
          disabled={isDisabled} 
        />
      </div>
    </div>
  )
);

LengthSetting.displayName = 'LengthSetting';

export default LengthSetting;