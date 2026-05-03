import { useState, useEffect } from 'react';
const DARK_KEY = 'bohol_dark_mode';
export function useDarkMode() {
  const [dark, setDark] = useState<boolean>(() => {
    return localStorage.getItem(DARK_KEY) === 'true';
  });
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(DARK_KEY, String(dark));
  }, [dark]);
  const toggle = () => setDark((prev) => !prev);
  return { dark, toggle };
}