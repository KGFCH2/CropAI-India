import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const themes = [
    { value: 'light', icon: Sun, label: 'Light', bg: 'linear-gradient(90deg,#FDE68A,#FB923C)' },
    { value: 'dark', icon: Moon, label: 'Dark', bg: 'linear-gradient(90deg,#60A5FA,#1E3A8A)' },
    { value: 'system', icon: Laptop, label: 'Auto', bg: 'linear-gradient(90deg,#A78BFA,#FB7185)' },
  ];

  const idx = Math.max(0, themes.findIndex(t => t.value === theme));
  const percent = 100 / themes.length;
  const left = `${idx * percent}%`;
  const sliderBg = themes[idx]?.bg || themes[0].bg;

  return (
    <div className="relative w-[220px] md:w-[260px]">
      <div className="relative bg-white/10 dark:bg-black/10 rounded-3xl p-1.5 border border-white/10 dark:border-white/6 shadow-lg">
        {/* Sliding highlight */}
        <div
          aria-hidden
          className="absolute top-1 left-0 h-[42px] rounded-xl transition-all duration-300 shadow-2xl"
          style={{
            width: `${percent}%`,
            left,
            background: sliderBg,
            transform: 'translateZ(0)'
          }}
        />

        <div className="relative z-10 flex">
          {themes.map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              onClick={() => setTheme(value as 'light' | 'dark' | 'system')}
              aria-pressed={theme === value}
              className={`flex-1 relative px-3 py-2 flex items-center justify-center gap-2 text-sm font-semibold rounded-lg transition-colors duration-300 focus:outline-none ${theme === value
                  ? 'text-white'
                  : 'text-gray-300 dark:text-gray-400 hover:text-white'
                }`}
              title={`Switch to ${label} mode`}
            >
              <Icon className={`w-4 h-4 transition-transform duration-300 ${theme === value ? 'scale-110' : ''}`} />
              <span className="hidden sm:inline-block text-xs tracking-wide">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
