'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';

import { DockItem } from './dock';

export const ThemeToggle = ({ label }: { label: string }) => {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (e: React.MouseEvent<HTMLElement>) => {
    const root = document.documentElement;
    const next = (resolvedTheme ?? (root.classList.contains('dark') ? 'dark' : 'light')) === 'dark' ? 'light' : 'dark';

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      // next-themes applies the class in an effect, too late for the snapshot of the new theme.
      root.classList.toggle('dark', next === 'dark');
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
        );
      })
      // Rejects when the browser skips the transition; the theme is already switched by then.
      .catch(() => {});
  };

  return (
    <DockItem
      label={label}
      onClick={toggle}
      // Both icons are rendered and CSS picks one, so server and client markup match.
      icon={
        <>
          <Sun className="size-[18px] dark:hidden" />
          <Moon className="hidden size-[18px] dark:block" />
        </>
      }
    />
  );
};
