import React from 'react';
import Button from './Button';
import { AnimatePresence, motion } from 'framer-motion';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black bg-opacity-70 flex items-end justify-center z-50"
          onClick={onClose}
        >
          <motion.div
            className="bg-brand-gray-dark w-full max-w-md rounded-t-2xl p-6 flex flex-col gap-4"
            onClick={e => e.stopPropagation()}
            initial={{ translateY: 200, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            exit={{ translateY: 200, opacity: 0 }}
          >
            <h2 className="text-xl font-bold text-center">{title}</h2>
            <div className="text-brand-light text-center">{children}</div>
            <Button onClick={onClose} variant="secondary">
              OK
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
