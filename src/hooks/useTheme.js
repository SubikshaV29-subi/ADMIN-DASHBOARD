import { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

/**
 * Custom hook for managing theme (dark/light mode)
 * Provides theme state and toggle function
 * Persists theme preference in localStorage
 * 
 * @returns {Object} theme state and toggle function
 */
export const useTheme = () => {
  // Try to use context if available
  try {
    const context = useContext(ThemeContext);
    if (!context) {
      throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
  } catch (error) {
    // Fallback to local state if context is not available
    console.warn('ThemeContext not available, using local state:', error.message);
    
    const [isDarkMode, setIsDarkModeState] = useState(() => {
      // Check localStorage for saved theme
      const savedTheme = localStorage.getItem('admin-dashboard-theme');
      
      // Check system preference
      const systemPrefersDark = window.matchMedia && 
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      // Priority: saved theme > system preference > default light
      return savedTheme === 'dark' || 
        (!savedTheme && systemPrefersDark) || 
        false;
    });

    // Toggle theme function
    const toggleTheme = () => {
      setIsDarkModeState(prev => {
        const newTheme = !prev;
        // Save to localStorage
        localStorage.setItem('admin-dashboard-theme', newTheme ? 'dark' : 'light');
        return newTheme;
      });
    };

    // Set theme on initial render and when it changes
    useEffect(() => {
      const root = document.documentElement;
      
      if (isDarkMode) {
        root.classList.add('dark-mode');
        root.setAttribute('data-theme', 'dark');
        document.body.style.backgroundColor = '#1a1d28';
      } else {
        root.classList.remove('dark-mode');
        root.setAttribute('data-theme', 'light');
        document.body.style.backgroundColor = '#f8f9fa';
      }

      // Update meta theme-color for mobile browsers
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', isDarkMode ? '#1a1d28' : '#4361ee');
      }
    }, [isDarkMode]);

    // Listen for system theme changes
    useEffect(() => {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      const handleChange = (e) => {
        // Only auto-change if user hasn't set a preference
        if (!localStorage.getItem('admin-dashboard-theme')) {
          setIsDarkModeState(e.matches);
        }
      };

      mediaQuery.addEventListener('change', handleChange);
      
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }, []);

    return { isDarkMode, toggleTheme };
  }
};

/**
 * Hook to get theme colors based on current theme
 * @returns {Object} Theme colors object
 */
export const useThemeColors = () => {
  const { isDarkMode } = useTheme();
  
  return {
    isDarkMode,
    colors: {
      primary: isDarkMode ? '#4895ef' : '#4361ee',
      primaryLight: isDarkMode ? '#4361ee' : '#4895ef',
      secondary: isDarkMode ? '#4cc9f0' : '#3f37c9',
      success: '#4fd1c5',
      warning: '#f72585',
      danger: '#ef233c',
      background: isDarkMode ? '#1a1d28' : '#f8f9fa',
      card: isDarkMode ? '#2d3240' : '#ffffff',
      text: isDarkMode ? '#f8f9fa' : '#212529',
      textSecondary: isDarkMode ? '#a0a3a8' : '#6c757d',
      border: isDarkMode ? '#3a3f4d' : '#e9ecef',
      shadow: isDarkMode ? 
        '0 10px 20px rgba(0,0,0,0.2)' : 
        '0 10px 20px rgba(0,0,0,0.08)'
    }
  };
};

/**
 * Hook for theme-aware styling
 * @returns {Function} Function that returns className based on theme
 */
export const useThemeClass = () => {
  const { isDarkMode } = useTheme();
  
  return (lightClass, darkClass) => {
    return isDarkMode ? darkClass : lightClass;
  };
};

/**
 * Hook to get theme icon based on current theme
 * @returns {Object} Theme icons
 */
export const useThemeIcons = () => {
  const { isDarkMode } = useTheme();
  
  return {
    themeIcon: isDarkMode ? 'fa-sun' : 'fa-moon',
    themeText: isDarkMode ? 'Light Mode' : 'Dark Mode',
    themeEmoji: isDarkMode ? '☀️' : '🌙'
  };
};

/**
 * Hook for conditional rendering based on theme
 * @returns {Function} Render function
 */
export const useThemeRender = () => {
  const { isDarkMode } = useTheme();
  
  return {
    renderIfLight: (component) => !isDarkMode ? component : null,
    renderIfDark: (component) => isDarkMode ? component : null,
    renderByTheme: (lightComponent, darkComponent) => 
      isDarkMode ? darkComponent : lightComponent
  };
};