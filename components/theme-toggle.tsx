'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-muted"
    >
      <Sun size={19} className="rotate-0 scale-100 transition dark:-rotate-90 dark:scale-0" />
      <Moon size={19} className="absolute rotate-90 scale-0 transition dark:rotate-0 dark:scale-100" />
    </button>
  );
};

export default ThemeToggle;
