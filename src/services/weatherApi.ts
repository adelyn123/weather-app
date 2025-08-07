import axios from 'axios';
import { WeatherData } from '../types/weather';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "7097b8d2e021a4b20871c10cb2e158e0";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const weatherApi = {
  async getWeatherData(location: string): Promise<WeatherData> {
    try {
      // Get current weather
      const currentResponse = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: location,
          appid: API_KEY,
          units: 'metric' // Use Celsius
        }
      });

      // Get 5-day forecast (free tier limitation)
      const forecastResponse = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: location,
          appid: API_KEY,
          units: 'metric',
          cnt: 40 // 5 days * 8 forecasts per day = 40
        }
      });

      // Transform OpenWeatherMap data to our format
      return this.transformWeatherData(currentResponse.data, forecastResponse.data);
    } catch (error: any) {
      if (error.response?.data) {
        throw new Error(error.response.data.message || 'Failed to fetch weather data');
      }
      throw new Error('Network error occurred');
    }
  },

  transformWeatherData(currentData: any, forecastData: any): WeatherData {
    // Helper function to title case city names
    const titleCase = (str: string) => {
      return str.replace(/\w\S*/g, (txt) => 
        txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
      );
    };

    // Get daily forecasts (group by day)
    const dailyForecasts = this.groupForecastsByDay(forecastData.list);

    return {
      location: {
        name: titleCase(currentData.name),
        region: currentData.sys.country,
        country: currentData.sys.country,
        lat: currentData.coord.lat,
        lon: currentData.coord.lon,
        localtime: new Date().toISOString()
      },
      current: {
        temp_c: Math.round(currentData.main.temp),
        temp_f: Math.round((currentData.main.temp * 9/5) + 32),
        condition: {
          text: currentData.weather[0].main,
          icon: this.getWeatherIcon(currentData.weather[0].icon),
          code: currentData.weather[0].id
        },
        humidity: currentData.main.humidity,
        wind_kph: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
        wind_mph: Math.round(currentData.wind.speed * 2.237), // Convert m/s to mph
        wind_dir: this.getWindDirection(currentData.wind.deg),
        pressure_mb: currentData.main.pressure,
        feelslike_c: Math.round(currentData.main.feels_like),
        feelslike_f: Math.round((currentData.main.feels_like * 9/5) + 32),
        uv: 0, // OpenWeatherMap free tier doesn't include UV
        visibility_km: Math.round(currentData.visibility / 1000) // Convert m to km
      },
      forecast: {
        forecastday: dailyForecasts
      }
    };
  },

  getWeatherIcon(iconCode: string): string {
    // Use better weather icons that are more visible
    const iconMap: { [key: string]: string } = {
      '01d': '☀️', // clear sky day
      '01n': '🌙', // clear sky night
      '02d': '⛅', // few clouds day
      '02n': '☁️', // few clouds night
      '03d': '☁️', // scattered clouds
      '03n': '☁️', // scattered clouds
      '04d': '☁️', // broken clouds
      '04n': '☁️', // broken clouds
      '09d': '🌧️', // shower rain
      '09n': '🌧️', // shower rain
      '10d': '🌦️', // rain day
      '10n': '🌧️', // rain night
      '11d': '⛈️', // thunderstorm
      '11n': '⛈️', // thunderstorm
      '13d': '🌨️', // snow
      '13n': '🌨️', // snow
      '50d': '🌫️', // mist
      '50n': '🌫️', // mist
    };

    return iconMap[iconCode] || '🌤️';
  },

  groupForecastsByDay(forecastList: any[]): any[] {
    const dailyData: { [key: string]: any } = {};

    forecastList.forEach((forecast: any) => {
      const date = new Date(forecast.dt * 1000);
      const dayKey = date.toISOString().split('T')[0];

      if (!dailyData[dayKey]) {
        dailyData[dayKey] = {
          date: dayKey,
          day: {
            maxtemp_c: -100,
            maxtemp_f: -100,
            mintemp_c: 100,
            mintemp_f: 100,
            avgtemp_c: 0,
            avgtemp_f: 0,
            maxwind_kph: 0,
            maxwind_mph: 0,
            totalprecip_mm: 0,
            totalprecip_in: 0,
            avghumidity: 0,
            condition: {
              text: forecast.weather[0].main,
              icon: this.getWeatherIcon(forecast.weather[0].icon),
              code: forecast.weather[0].id
            },
            uv: 0
          },
          hour: []
        };
      }

      const temp_c = forecast.main.temp;
      const temp_f = (temp_c * 9/5) + 32;

      // Update max/min temps
      dailyData[dayKey].day.maxtemp_c = Math.max(dailyData[dayKey].day.maxtemp_c, temp_c);
      dailyData[dayKey].day.maxtemp_f = Math.max(dailyData[dayKey].day.maxtemp_f, temp_f);
      dailyData[dayKey].day.mintemp_c = Math.min(dailyData[dayKey].day.mintemp_c, temp_c);
      dailyData[dayKey].day.mintemp_f = Math.min(dailyData[dayKey].day.mintemp_f, temp_f);

      // Accumulate for average
      dailyData[dayKey].day.avgtemp_c += temp_c;
      dailyData[dayKey].day.avgtemp_f += temp_f;
      dailyData[dayKey].day.avghumidity += forecast.main.humidity;

      // Update max wind
      const wind_kph = forecast.wind.speed * 3.6;
      const wind_mph = forecast.wind.speed * 2.237;
      dailyData[dayKey].day.maxwind_kph = Math.max(dailyData[dayKey].day.maxwind_kph, wind_kph);
      dailyData[dayKey].day.maxwind_mph = Math.max(dailyData[dayKey].day.maxwind_mph, wind_mph);

      // Add hourly data
      dailyData[dayKey].hour.push({
        time: date.toISOString(),
        temp_c: temp_c,
        temp_f: temp_f,
        condition: {
          text: forecast.weather[0].main,
          icon: this.getWeatherIcon(forecast.weather[0].icon),
          code: forecast.weather[0].id
        },
        wind_kph: wind_kph,
        wind_mph: wind_mph,
        wind_dir: this.getWindDirection(forecast.wind.deg),
        humidity: forecast.main.humidity,
        chance_of_rain: forecast.pop * 100, // Probability of precipitation
        chance_of_snow: 0
      });
    });

    // Calculate averages and round values
    Object.values(dailyData).forEach((day: any) => {
      const count = day.hour.length;
      day.day.avgtemp_c = Math.round(day.day.avgtemp_c / count);
      day.day.avgtemp_f = Math.round(day.day.avgtemp_f / count);
      day.day.avghumidity = Math.round(day.day.avghumidity / count);
      day.day.maxtemp_c = Math.round(day.day.maxtemp_c);
      day.day.maxtemp_f = Math.round(day.day.maxtemp_f);
      day.day.mintemp_c = Math.round(day.day.mintemp_c);
      day.day.mintemp_f = Math.round(day.day.mintemp_f);
      day.day.maxwind_kph = Math.round(day.day.maxwind_kph);
      day.day.maxwind_mph = Math.round(day.day.maxwind_mph);
    });

    // Filter out current day and past dates, return only future days
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const futureDays = Object.values(dailyData).filter((day: any) => {
      const dayDate = new Date(day.date);
      return dayDate > today; // Only days after today (not including today)
    });

    return futureDays.slice(0, 5); // Return up to 5 future days
  },

  getWindDirection(degrees: number): string {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  }
};

// Keep mock data for demo mode
export const mockWeatherData: WeatherData = {
  location: {
    name: "New York",
    region: "New York",
    country: "United States of America",
    lat: 40.71,
    lon: -74.01,
    localtime: "2024-01-15 14:30"
  },
  current: {
    temp_c: 22,
    temp_f: 71.6,
    condition: {
      text: "Partly cloudy",
      icon: "⛅",
      code: 1003
    },
    humidity: 65,
    wind_kph: 15,
    wind_mph: 9.3,
    wind_dir: "SE",
    pressure_mb: 1013,
    feelslike_c: 24,
    feelslike_f: 75.2,
    uv: 5,
    visibility_km: 10
  },
  forecast: {
    forecastday: [
      {
        date: "2024-01-15",
        day: {
          maxtemp_c: 25,
          maxtemp_f: 77,
          mintemp_c: 18,
          mintemp_f: 64.4,
          avgtemp_c: 21.5,
          avgtemp_f: 70.7,
          maxwind_kph: 20,
          maxwind_mph: 12.4,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          avghumidity: 60,
          condition: {
            text: "Partly cloudy",
            icon: "⛅",
            code: 1003
          },
          uv: 5
        },
        hour: []
      }
    ]
  }
}; 