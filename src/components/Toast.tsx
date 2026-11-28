import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={message ? 'toast is-visible' : 'toast'}
    >
      {message ? (
        <>
          <span className="toast-check" aria-hidden="true">
            ✓
          </span>
          <span>{message}</span>
        </>
      ) : null}
    </div>
  );
};
