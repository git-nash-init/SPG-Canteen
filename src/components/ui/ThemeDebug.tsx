import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';

const ThemeDebug: React.FC = () => {
  const { theme } = useTheme();

  React.useEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    
    console.log('=== THEME DEBUG ===');
    console.log('Current theme:', theme);
    console.log('Body classes:', body.className);
    console.log('Root classes:', root.className);
    console.log('Body background color:', window.getComputedStyle(body).backgroundColor);
    console.log('Root background color:', window.getComputedStyle(root).backgroundColor);
    console.log('CSS --background variable:', getComputedStyle(root).getPropertyValue('--background'));
  }, [theme]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg text-xs">
        <div>Theme: <strong>{theme}</strong></div>
        <div>BG: <span className="inline-block w-4 h-4 border border-gray-300" style={{backgroundColor: 'hsl(var(--background))'}}></span></div>
      </div>
    </div>
  );
};

export default ThemeDebug;