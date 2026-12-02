import { createContext, useContext, useState } from 'react';

// CONTEXT: Ein "Warenlager" für Daten, auf das jede Komponente im Baum direkt
// zugreifen kann – ohne die Daten über viele Ebenen als Props durchzureichen (Prop Drilling).
// Der Wert in createContext() ist nur der Standardwert, falls kein Provider darüber liegt.
export const ThemeContext = createContext('cyberpunk');

// Der PROVIDER füllt das Lager: Alle Komponenten innerhalb von {children}
// können den Wert lesen. Ändert sich der State hier, rendern alle Leser neu.
export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState('cyberpunk');

  // Wir geben State und Setter weiter, damit Kinder das Theme auch ändern können.
  const value = { theme, setTheme };

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

// CUSTOM HOOK: Verpackt useContext(ThemeContext), damit Komponenten nur useTheme() aufrufen müssen.
export function useTheme() {
  // useContext liest den Wert vom nächsten ThemeContext-Provider oberhalb im Baum.
  const ctx = useContext(ThemeContext);
  // Schutz: Fehler werfen, wenn der Hook außerhalb des Providers benutzt wird.
  if (!ctx) throw new Error('useTheme must be used withing the ThemeContextProvider');

  return ctx;
}
