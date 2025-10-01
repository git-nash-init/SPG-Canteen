import React from 'react';
import { cn } from '@/lib/utils';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  section?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full';
}

const maxWidthClasses = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  '4xl': 'max-w-4xl',
  '6xl': 'max-w-6xl',
  full: 'max-w-full',
};

const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className = '',
  section = false,
  maxWidth = 'lg'
}) => {
  const baseClasses = cn(
    'w-full mx-auto',
    maxWidthClasses[maxWidth],
    section ? 'section-padding' : 'container-responsive',
    className
  );

  if (section) {
    return (
      <section className={baseClasses}>
        {children}
      </section>
    );
  }

  return (
    <div className={baseClasses}>
      {children}
    </div>
  );
};

export default ResponsiveContainer;