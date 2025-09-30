
// src/components/ui/useToast.tsx
import { useState } from 'react';
import Toast from './Toast';

export const useToast = () => {
  const [toasts, setToasts] = useState<string[]>([]);

  const addToast = (message: string) => {
    setToasts((prevToasts) => [...prevToasts, message]);

    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.slice(1));
    }, 3000); // Remove o toast após 3 segundos
  };

  const ToastContainer = () => (
    <>
      {toasts.map((toast, index) => (
        <Toast key={index} message={toast} onClose={() => setToasts(toasts.filter((_, i) => i !== index))} />
      ))}
    </>
  );

  return {
    addToast,
    ToastContainer,
  };
};
