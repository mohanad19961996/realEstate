import React, { createContext, useContext, useEffect, useState } from 'react';

export type ColorTheme = 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'teal';
export type Mode = 'light' | 'dark';

interface ThemeContextType {
  colorTheme: ColorTheme;
  mode: Mode;
  setColorTheme: (theme: ColorTheme) => void;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
  isThemePanelOpen: boolean;
  setIsThemePanelOpen: (open: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themeColors = {
  blue: {
    light: {
      primary: '#2563eb',
      primaryForeground: '#ffffff',
      accent: '#dbeafe',
      accentForeground: '#1e40af',
    },
    dark: {
      primary: '#3b82f6',
      primaryForeground: '#ffffff',
      accent: '#1e3a8a',
      accentForeground: '#dbeafe',
    }
  },
  green: {
    light: {
      primary: '#16a34a',
      primaryForeground: '#ffffff',
      accent: '#dcfce7',
      accentForeground: '#15803d',
    },
    dark: {
      primary: '#22c55e',
      primaryForeground: '#ffffff',
      accent: '#14532d',
      accentForeground: '#dcfce7',
    }
  },
  purple: {
    light: {
      primary: '#9333ea',
      primaryForeground: '#ffffff',
      accent: '#f3e8ff',
      accentForeground: '#7c3aed',
    },
    dark: {
      primary: '#a855f7',
      primaryForeground: '#ffffff',
      accent: '#581c87',
      accentForeground: '#f3e8ff',
    }
  },
  orange: {
    light: {
      primary: '#ea580c',
      primaryForeground: '#ffffff',
      accent: '#fed7aa',
      accentForeground: '#c2410c',
    },
    dark: {
      primary: '#f97316',
      primaryForeground: '#ffffff',
      accent: '#9a3412',
      accentForeground: '#fed7aa',
    }
  },
  red: {
    light: {
      primary: '#dc2626',
      primaryForeground: '#ffffff',
      accent: '#fecaca',
      accentForeground: '#b91c1c',
    },
    dark: {
      primary: '#ef4444',
      primaryForeground: '#ffffff',
      accent: '#991b1b',
      accentForeground: '#fecaca',
    }
  },
  teal: {
    light: {
      primary: '#0d9488',
      primaryForeground: '#ffffff',
      accent: '#ccfbf1',
      accentForeground: '#0f766e',
    },
    dark: {
      primary: '#14b8a6',
      primaryForeground: '#ffffff',
      accent: '#134e4a',
      accentForeground: '#ccfbf1',
    }
  }
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorTheme, setColorTheme] = useState<ColorTheme>('teal');
  const [mode, setMode] = useState<Mode>('light');
  const [isThemePanelOpen, setIsThemePanelOpen] = useState(false);

  // Remove localStorage loading - always use defaults

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    const colors = themeColors[colorTheme][mode];
    
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-foreground', colors.primaryForeground);
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-foreground', colors.accentForeground);
    
    // Apply dark class
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Remove localStorage saving
  }, [colorTheme, mode]);

  const toggleMode = () => {
    setMode(mode === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider
      value={{
        colorTheme,
        mode,
        setColorTheme,
        setMode,
        toggleMode,
        isThemePanelOpen,
        setIsThemePanelOpen,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}