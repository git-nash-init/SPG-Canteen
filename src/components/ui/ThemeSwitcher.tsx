import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      className="
        relative inline-flex h-6 w-11 items-center rounded-full 
        bg-muted hover:bg-muted/80 transition-colors duration-200 
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
        dark:focus:ring-offset-background
      "
      title={`Switch to ${isDark ? 'Light Mode' : 'Dark Mode'}`}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="
          inline-block h-4 w-4 transform rounded-full 
          bg-primary shadow-sm transition-transform duration-200
        "
        animate={{
          x: isDark ? 24 : 4,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
      >
        <motion.div
          className="flex h-full w-full items-center justify-center"
          animate={{ rotate: isDark ? 360 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isDark ? (
            <Moon className="h-2.5 w-2.5 text-primary-foreground" />
          ) : (
            <Sun className="h-2.5 w-2.5 text-primary-foreground" />
          )}
        </motion.div>
      </motion.div>
    </motion.button>
  );
};

export default ThemeSwitcher;