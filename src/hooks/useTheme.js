import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTheme } from '../features/ui/uiSlice.js';

export function useTheme() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  useEffect(() => {
    const stored = localStorage.getItem('novamart-theme');
    if (stored) dispatch(setTheme(stored));
  }, [dispatch]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('novamart-theme', theme);
  }, [theme]);

  return theme;
}
