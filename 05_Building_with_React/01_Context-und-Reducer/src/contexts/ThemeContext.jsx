import { createContext, useContext, useState } from 'react';

export const ThemeContext = createContext('cyberpunk'); // Warenlager

export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState('cyberpunk');

  const value = { theme, setTheme };

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used withing the ThemeContextProvider');

  return ctx;
}
