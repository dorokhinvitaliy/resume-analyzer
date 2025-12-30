
import React from 'react';
import Button from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-end justify-center z-50" onClick={onClose}>
      <div 
        className="bg-brand-gray-dark w-full max-w-md rounded-t-2xl p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-center">{title}</h2>
        <div className="text-brand-light text-center">{children}</div>
        <Button onClick={onClose} variant="secondary">OK</Button>
      </div>
    </div>
  );
};

export default Modal;
