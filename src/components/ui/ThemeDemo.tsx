import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const ThemeDemo: React.FC = () => {
  const { theme } = useTheme();

  const colorVars = [
    { name: 'Primary', var: '--primary', class: 'bg-primary text-primary-foreground' },
    { name: 'Accent', var: '--accent', class: 'bg-accent text-accent-foreground' },
    { name: 'Background', var: '--background', class: 'bg-background text-foreground' },
    { name: 'Card', var: '--card', class: 'bg-card text-card-foreground' },
    { name: 'Muted', var: '--muted', class: 'bg-muted text-muted-foreground' },
  ];

  return (
    <Card className="w-full max-w-2xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Theme System Demo
          <Badge variant="outline">{theme === 'light' ? '☀️ Day Mode' : '🌙 Dark Mode'}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-muted-foreground">
          Current color scheme maintains consistency across theme switches
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {colorVars.map((color) => (
            <div
              key={color.name}
              className={`${color.class} p-4 rounded-lg border border-border/50`}
            >
              <div className="font-medium">{color.name}</div>
              <div className="text-xs opacity-75">{color.var}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-4">
          <Button variant="default" size="sm">Primary Button</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <Button variant="outline" size="sm">Outline</Button>
          <Button variant="ghost" size="sm">Ghost</Button>
        </div>

        <div className="text-sm text-muted-foreground pt-4">
          <strong>Day Mode:</strong> Green (#4CAF50), White background, Dark Gray text (#212121), Orange-Red accent (#FF5722)
          <br />
          <strong>Dark Mode:</strong> Same green primary, Dark background, Light text, Bright orange-red accent
        </div>
      </CardContent>
    </Card>
  );
};

export default ThemeDemo;