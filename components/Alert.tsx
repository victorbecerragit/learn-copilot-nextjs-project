/*
* NextJS TS Alert component
*
* This component is used to display an alert message to the user. It can be used to display success, error, warning, or info messages.
* The component accepts the following props:
* - type: The type of alert (success, error, warning, info)
* - message: The message to display in the alert
* - onClose: A function to call when the alert is closed
*
* Example usage:
* <Alert type="success" message="Your changes have been saved!" onClose={() => console.log('Alert closed')} />
*/

import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose: () => void;
}

const ALERT_CLASSES: Record<'success' | 'error' | 'warning' | 'info', string> = {
  success: 'alert-success',
  error: 'alert-error',
  warning: 'alert-warning',
  info: 'alert-info',
};

const Alert: React.FC<AlertProps> = React.memo(
  ({ type, message, onClose }) => (
    <div className={`alert ${ALERT_CLASSES[type]}`}>
      <span>{message}</span>
      <button onClick={onClose} className="close-button" aria-label="Close alert">
        X
      </button>
    </div>
  )
);

Alert.displayName = 'Alert';

export default Alert;