import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';

const BackgroundTest: React.FC = () => {
  const { theme } = useTheme();

  React.useEffect(() => {
    console.log('\n=== THEME DEBUG ===');
    console.log('Current theme:', theme);
    console.log('Body classes:', document.body.className);
    console.log('HTML classes:', document.documentElement.className);
    console.log('Body computed background:', window.getComputedStyle(document.body).backgroundColor);
    console.log('HTML computed background:', window.getComputedStyle(document.documentElement).backgroundColor);
    console.log('CSS --background var:', getComputedStyle(document.documentElement).getPropertyValue('--background'));
    console.log('===================\n');
  }, [theme]);

  const forceWhite = () => {
    // Force remove dark class and test
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark');
    document.documentElement.style.setProperty('--bg-color', 'white');
    console.log('\ud83d\uddd1\ufe0f Forced light mode - removed dark classes');
    console.log('HTML classes:', document.documentElement.className);
    console.log('Body classes:', document.body.className);
    console.log('--bg-color variable:', getComputedStyle(document.documentElement).getPropertyValue('--bg-color'));
  };
  
  const forceDark = () => {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
    document.documentElement.style.setProperty('--bg-color', '#111');
    console.log('\ud83c\udf19 Forced dark mode - added dark classes');
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-card border border-border rounded-lg p-4 shadow-lg">
        <div className="text-sm mb-2">Theme: <strong>{theme}</strong></div>
        <div className="flex gap-2">
          <button 
            onClick={forceWhite}
            className="bg-primary text-primary-foreground px-3 py-1 rounded text-xs"
          >
            Force Light
          </button>
          <button 
            onClick={forceDark}
            className="bg-secondary text-secondary-foreground px-3 py-1 rounded text-xs"
          >
            Force Dark
          </button>
        </div>
        <div className="mt-2">
          <div className="w-full h-4 bg-background border border-gray-300"></div>
          <div className="text-xs mt-1">Background Color Test</div>
        </div>
      </div>
    </div>
  );
};

export default BackgroundTest;