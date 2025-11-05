import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './public/**/*.html',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - MUI Inspired
        'geotapp-dark-blue': '#1976D2', // MUI primary blue
        'geotapp-vibrant-green': '#4CAF50', // MUI green

        // Blue Palette (MUI Blues)
        'geotapp-blue-900': '#0D47A1', // MUI blue 900
        'geotapp-blue-800': '#1565C0', // MUI blue 800
        'geotapp-blue-700': '#1976D2', // MUI blue 700
        'geotapp-blue-600': '#1E88E5', // MUI blue 600
        'geotapp-blue-500': '#2196F3', // MUI blue 500
        'geotapp-blue-400': '#42A5F5', // MUI blue 400
        'geotapp-blue-300': '#64B5F6', // MUI blue 300
        'geotapp-blue-200': '#90CAF9', // MUI blue 200
        'geotapp-blue-100': '#BBDEFB', // MUI blue 100
        'geotapp-blue-50': '#E3F2FD',  // MUI blue 50

        // Green Palette (MUI Greens)
        'geotapp-green-900': '#1B5E20', // MUI green 900
        'geotapp-green-800': '#2E7D32', // MUI green 800
        'geotapp-green-700': '#388E3C', // MUI green 700
        'geotapp-green-600': '#43A047', // MUI green 600
        'geotapp-green-500': '#4CAF50', // MUI green 500
        'geotapp-green-400': '#66BB6A', // MUI green 400
        'geotapp-green-300': '#81C784', // MUI green 300
        'geotapp-green-200': '#A5D6A7', // MUI green 200
        'geotapp-green-100': '#C8E6C9', // MUI green 100
        'geotapp-green-50': '#E8F5E9',  // MUI green 50

        // Gray Palette (MUI Grays)
        'geotapp-gray-900': '#212121', // MUI gray 900
        'geotapp-gray-800': '#424242', // MUI gray 800
        'geotapp-gray-700': '#616161', // MUI gray 700
        'geotapp-gray-600': '#757575', // MUI gray 600
        'geotapp-gray-500': '#9E9E9E', // MUI gray 500
        'geotapp-gray-400': '#BDBDBD', // MUI gray 400
        'geotapp-gray-300': '#E0E0E0', // MUI gray 300
        'geotapp-gray-200': '#EEEEEE', // MUI gray 200
        'geotapp-gray-100': '#F5F5F5', // MUI gray 100
        'geotapp-gray-50': '#FAFAFA',  // MUI gray 50

        // Alias for backward compatibility
        'geotapp-light-gray': '#F5F5F5', // MUI gray 100
        'geotapp-medium-gray': '#757575', // MUI gray 600
        'geotapp-dark-gray': '#212121', // MUI gray 900
        'geotapp-blue-light': '#42A5F5', // MUI blue 400
        'geotapp-blue-dark': '#0D47A1', // MUI blue 900
        'geotapp-green-light': '#81C784', // MUI green 300
        'geotapp-green-dark': '#2E7D32', // MUI green 800

        // Accent/State Colors (MUI)
        'geotapp-red': '#F44336', // MUI red
        'geotapp-yellow': '#FFC107', // MUI amber
        'geotapp-orange': '#FF9800', // MUI orange
        'geotapp-teal': '#009688', // MUI teal
        'geotapp-purple': '#673AB7', // MUI deep purple
      },
      fontFamily: {
        'roboto': ['Roboto', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'mui-1': '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
        'mui-2': '0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23)',
        'mui-3': '0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)',
        'mui-4': '0 14px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22)',
        'mui-5': '0 19px 38px rgba(0,0,0,0.30), 0 15px 12px rgba(0,0,0,0.22)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-blue': 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)',
        'gradient-green': 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
