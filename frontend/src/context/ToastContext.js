// context/ToastContext.js - Toast notification system

import React, { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function showToast(message, type) {
    const id = Date.now();
    setToasts(function (prev) { return [...prev, { id, message, type: type || 'success' }]; });
    setTimeout(function () {
      setToasts(function (prev) { return prev.filter(function (t) { return t.id !== id; }); });
    }, 3000);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-wrap">
        
        {toasts.map(function (t) {
          return (
            <div key={t.id} className="vc-toast">
              
              <i className={'bi ' + (t.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle')}></i>
              {t.message}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() { return useContext(ToastContext); }
