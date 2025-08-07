import React from 'react';
import { ForecastDay } from '../types/weather';
import { Thermometer, Wind, Droplets } from 'lucide-react';

interface ForecastCardProps {
  forecast: ForecastDay;
  useCelsius?: boolean;
}

const ForecastCard: React.FC<ForecastCardProps> = ({ forecast, useCelsius = false }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="weather-card p-6 text-center">
      {/* Date */}
      <div className="mb-4">
        <span className="text-lg font-semibold text-gray-800 dark:text-white">
          {formatDate(forecast.date)}
        </span>
      </div>

      {/* Weather Icon and Condition */}
      <div className="mb-6">
        <div className="text-4xl mb-2">
          {forecast.day.condition.icon}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">{forecast.day.condition.text}</p>
      </div>

      {/* Temperature Range */}
      <div className="mb-6">
        <div className="flex justify-center items-center space-x-4">
          <div className="text-center">
            <div className="flex items-center space-x-1">
              <Thermometer className="w-4 h-4 text-red-500" />
              <span className="text-sm text-gray-500 dark:text-gray-400">High</span>
            </div>
            <p className="text-xl font-bold text-gray-800 dark:text-white">
              {useCelsius ? Math.round(forecast.day.maxtemp_c) : Math.round(forecast.day.maxtemp_f)}
              <span className="text-lg font-normal text-gray-600 dark:text-gray-300">
                {useCelsius ? '°C' : '°F'}
              </span>
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center space-x-1">
              <Thermometer className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Low</span>
            </div>
            <p className="text-xl font-bold text-gray-800 dark:text-white">
              {useCelsius ? Math.round(forecast.day.mintemp_c) : Math.round(forecast.day.mintemp_f)}
              <span className="text-lg font-normal text-gray-600 dark:text-gray-300">
                {useCelsius ? '°C' : '°F'}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Wind</span>
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-white">
            {Math.round(forecast.day.maxwind_kph)} km/h
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Droplets className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Humidity</span>
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-white">
            {Math.round(forecast.day.avghumidity)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard; 