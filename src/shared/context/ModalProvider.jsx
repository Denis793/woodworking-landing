import { useState } from 'react';
import { ModalContext } from './modalContext';

export function ModalProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success', duration = 2000) => {
    setToast({ message, type, id: Date.now() });
    if (duration) {
      setTimeout(() => setToast(null), duration);
    }
  };

  const closeToast = () => {
    setToast(null);
  };

  return <ModalContext.Provider value={{ showToast, closeToast, toast }}>{children}</ModalContext.Provider>;
}
