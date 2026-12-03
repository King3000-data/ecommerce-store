'use client';

import { Toaster } from 'react-hot-toast';

const ToastProvider = () => (
  <Toaster
    position="bottom-center"
    toastOptions={{
      className: '!rounded-full !bg-foreground !text-background !text-sm !px-4 !shadow-xl',
      success: { iconTheme: { primary: 'var(--brand)', secondary: 'var(--brand-foreground)' } },
    }}
  />
);

export default ToastProvider;
