import React from 'react';
import { WeatherData } from '../types/weather';
import { MapPin, Droplets, Wind, Eye, Sun } from 'lucide-react';

interface WeatherCardProps {
  weatherData: WeatherData;
  useCelsius?: boolean;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weatherData, useCelsius = false }) => {
  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="weather-card p-8 max-w-4xl mx-auto">
      {/* Header with Location and Time */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <MapPin className="w-6 h-6 text-blue-500 dark:text-blue-400" />
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {weatherData.location.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {weatherData.location.region}, {weatherData.location.country}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
              {formatTime(weatherData.location.localtime)}
            </p>
          </div>
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-8">
          <div className="text-8xl">
            {weatherData.current.condition.icon}
          </div>
          <div>
            <h3 className="text-7xl font-bold text-gray-800 dark:text-white">
              {useCelsius ? Math.round(weatherData.current.temp_c) : Math.round(weatherData.current.temp_f)}
              <span className="text-5xl font-normal text-gray-600 dark:text-gray-300">
                {useCelsius ? '°C' : '°F'}
              </span>
            </h3>
            <p className="text-2xl text-gray-600 dark:text-gray-300 mt-2">{weatherData.current.condition.text}</p>
            <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">
              Feels like {useCelsius ? Math.round(weatherData.current.feelslike_c) : Math.round(weatherData.current.feelslike_f)}
              {useCelsius ? '°C' : '°F'}
            </p>
          </div>
        </div>
      </div>

      {/* Weather Details - Integrated Design */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <Wind className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">Wind</p>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">{weatherData.current.wind_kph} km/h</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <Droplets className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">Humidity</p>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">{weatherData.current.humidity}%</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <Eye className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">Visibility</p>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">{weatherData.current.visibility_km} km</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <Sun className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">Pressure</p>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">{weatherData.current.pressure_mb} mb</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard; 