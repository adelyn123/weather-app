# 🌤️ Weather App

A modern, responsive weather application built with React, TypeScript, and Tailwind CSS. Get real-time weather data and forecasts for any location worldwide.

## ✨ Features

- **🌍 Real-time Weather Data** - Current conditions and 5-day forecast
- **🔍 Location Search** - Search any city worldwide
- **🌡️ Temperature Toggle** - Switch between °F and °C
- **🌙 Dark Mode** - Beautiful dark theme with smooth transitions
- **📱 Responsive Design** - Works perfectly on all devices
- **⚡ Fast & Lightweight** - Built with Vite for optimal performance
- **🎨 Modern UI** - Clean, glass-morphism design

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd weather-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

## 🛠️ Tech Stack

- **React 18** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **OpenWeatherMap API** - Weather data provider

## 🌙 Dark Mode

The app includes a beautiful dark mode that:
- **Auto-detects** system preference
- **Remembers** your choice in localStorage
- **Smooth transitions** between themes
- **Toggle button** in the top-right corner

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment Options

The app is ready to deploy to any static hosting platform:

- **Vercel** (Recommended) - `vercel`
- **Netlify** - Drag & drop `dist` folder
- **GitHub Pages** - Use `gh-pages` package
- **Firebase Hosting** - `firebase deploy`

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for production:
```
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

### API Key
Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

## 📱 PWA Ready

The app is structured to easily add PWA features:
- Installable on mobile devices
- Offline support
- App-like experience

## 🎨 Customization

### Colors & Themes
- Modify `tailwind.config.js` for custom colors
- Update `src/index.css` for component styles
- Dark mode styles use `dark:` prefix

### Components
- `WeatherCard` - Main weather display
- `ForecastCard` - 5-day forecast
- `SearchBar` - Location search
- `DarkModeToggle` - Theme switcher

## 📄 License

MIT License - feel free to use this project for your own weather app!

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS** 