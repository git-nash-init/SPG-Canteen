import React, { createContext, useContext, useEffect, useState } from 'react';

// 🌞🌙 Light and Dark mode theme system
type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  getThemeInfo: () => { name: string; description: string; emoji: string };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

const themeInfo = {
  light: {
    name: 'Light Mode',
    description: 'Clean, bright interface with vibrant colors',
    emoji: '🌞'
  },
  dark: {
    name: 'Dark Mode',
    description: 'Easy on eyes with dark backgrounds',
    emoji: '🌙'
  }
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      return savedTheme && ['light', 'dark'].includes(savedTheme) ? savedTheme : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;
    
    // Remove any existing theme classes
    root.classList.remove('light', 'dark');
    body.classList.remove('light', 'dark');
    
    // Apply current theme
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
    }
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
    
    console.log(`🎨 Theme applied: ${theme}`);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const getThemeInfo = () => themeInfo[theme];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, getThemeInfo }}>
      {children}
    </ThemeContext.Provider>
  );
};
