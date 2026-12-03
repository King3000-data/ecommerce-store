'use client';

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right';
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/** A slide-over panel built on Headless UI's accessible dialog. */
const Drawer: React.FC<DrawerProps> = ({ open, onClose, title, side = 'right', children, footer }) => (
  <Dialog open={open} onClose={onClose} className="relative z-50">
    <DialogBackdrop
      transition
      className="fixed inset-0 bg-black/40 backdrop-blur-sm transition duration-300 data-closed:opacity-0"
    />
    <div className={cn('fixed inset-y-0 flex w-full max-w-md', side === 'right' ? 'right-0' : 'left-0')}>
      <DialogPanel
        transition
        className={cn(
          'flex h-full w-full flex-col bg-background shadow-2xl transition duration-300 ease-out',
          side === 'right' ? 'data-closed:translate-x-full' : 'data-closed:-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="border-t px-5 py-5">{footer}</div>}
      </DialogPanel>
    </div>
  </Dialog>
);

export default Drawer;
