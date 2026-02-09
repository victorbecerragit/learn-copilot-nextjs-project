/*
* NextJS TS Button component
*
* This component is used to display a button element. It can be used for various actions such as submitting forms, triggering events, or navigating to other pages.
* The component accepts the following props:
* - label: The text to display on the button
* - onClick: A function to call when the button is clicked
* - variant: The style variant of the button (primary, secondary, danger, etc.)
* - disabled: Whether the button is disabled
*
* Example usage:
* <Button label="Click Me" onClick={() => console.log('Button clicked')} variant="primary" />
*/

import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<'primary' | 'secondary' | 'danger', string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  danger: 'btn-danger',
};

const Button: React.FC<ButtonProps> = React.memo(
  ({ label, onClick, variant = 'primary', disabled = false }) => (
    <button 
      onClick={onClick} 
      className={`button ${VARIANT_CLASSES[variant]}`}
      disabled={disabled}
    >
      {label}
    </button>
  )
);

Button.displayName = 'Button';

export default Button;
