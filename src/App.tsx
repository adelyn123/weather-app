import { useState, useEffect } from 'react';
import { WeatherData } from './types/weather';
import { weatherApi } from './services/weatherApi';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import DarkModeToggle from './components/DarkModeToggle';
import { CloudRain, AlertCircle } from 'lucide-react';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useCelsius, setUseCelsius] = useState(false);

  const handleSearch = async (location: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await weatherApi.getWeatherData(location);
      setWeatherData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch weather data');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch('New York');
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <DarkModeToggle />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <CloudRain className="w-8 h-8 text-blue-500 dark:text-blue-400" />
              <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Weather App</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
              Get current weather conditions and forecast for any location around the world.
            </p>
          </div>

          {/* Search and Controls - Integrated */}
          <div className="mb-8">
            <SearchBar onSearch={handleSearch} isLoading={loading} />
            
            {/* Temperature Unit Toggle - New Design */}
            <div className="flex justify-center mt-6">
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-full p-1 shadow-sm border border-white/20 dark:border-gray-700/20">
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setUseCelsius(false)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      !useCelsius 
                        ? 'bg-blue-500 text-white shadow-sm' 
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    Fahrenheit
                  </button>
                  <button
                    onClick={() => setUseCelsius(true)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      useCelsius 
                        ? 'bg-blue-500 text-white shadow-sm' 
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    Celsius
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <p className="text-red-700 dark:text-red-400">{error}</p>
              </div>
            </div>
          )}

          {/* Weather Content */}
          {weatherData && (
            <div className="space-y-8">
              {/* Current Weather */}
              <WeatherCard weatherData={weatherData} useCelsius={useCelsius} />

              {/* Forecast */}
              {weatherData.forecast?.forecastday && weatherData.forecast.forecastday.length > 0 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
                    {weatherData.forecast.forecastday.length}-Day Forecast
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {weatherData.forecast.forecastday.map((day, index) => (
                      <ForecastCard key={index} forecast={day} useCelsius={useCelsius} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Loading State */}
          {loading && !weatherData && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-300">Loading weather data...</p>
            </div>
          )}

          {/* Instructions */}
          {!weatherData && !loading && !error && (
            <div className="text-center py-12">
              <CloudRain className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2">Get Started</h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                Enter a city name above to get current weather conditions and forecast information.
              </p>
            </div>
          )}
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App; 