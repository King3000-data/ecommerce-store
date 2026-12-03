'use client';

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => (
  <Dialog open={open} onClose={onClose} className="relative z-50">
    <DialogBackdrop transition className="fixed inset-0 bg-black/50 backdrop-blur-sm transition duration-300 data-closed:opacity-0" />
    <div className="fixed inset-0 overflow-y-auto">
      <div className="flex min-h-full items-end justify-center p-0 sm:items-center sm:p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-4xl rounded-t-3xl bg-background p-5 shadow-2xl transition duration-300 ease-out data-closed:translate-y-8 data-closed:opacity-0 sm:rounded-3xl sm:p-8 sm:data-closed:translate-y-0 sm:data-closed:scale-95"
        >
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card shadow transition hover:scale-105"
          >
            <X size={18} />
          </button>
          {children}
        </DialogPanel>
      </div>
    </div>
  </Dialog>
);

export default Modal;
