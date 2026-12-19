import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null);
  const timerRef = useRef(null);

  const notify = useCallback((message, type = 'success') => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setNotification({ message, type });
    timerRef.current = window.setTimeout(() => {
      setNotification(null);
      timerRef.current = null;
    }, 4000);
  }, []);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      {notification && (
        <div className={`app-notification ${notification.type}`} role="status" aria-live="polite">
          <span className="app-notification-icon">{notification.type === 'error' ? '!' : notification.type === 'info' ? 'i' : '✓'}</span>
          <span>{notification.message}</span>
          <button type="button" aria-label="Dismiss notification" onClick={() => {
            if (timerRef.current) window.clearTimeout(timerRef.current);
            timerRef.current = null;
            setNotification(null);
          }}>×</button>
        </div>
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const notify = useContext(NotificationContext);
  if (!notify) throw new Error('useNotification must be used inside NotificationProvider.');
  return notify;
}
