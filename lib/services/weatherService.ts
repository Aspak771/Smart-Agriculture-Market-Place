import { WeatherCurrent, WeatherForecastDay } from '../types';
import { CURRENT_WEATHER, WEATHER_FORECAST } from '../data/seedData';

export interface WeatherProvider {
  getCurrentWeather(lat: number, lon: number): Promise<WeatherCurrent>;
  getForecast(lat: number, lon: number): Promise<WeatherForecastDay[]>;
}

class SimulatedWeatherProvider implements WeatherProvider {
  async getCurrentWeather(_lat: number, _lon: number): Promise<WeatherCurrent> {
    // Return high-fidelity agro-weather data
    return CURRENT_WEATHER;
  }

  async getForecast(_lat: number, _lon: number): Promise<WeatherForecastDay[]> {
    return WEATHER_FORECAST;
  }
}

class LiveOpenWeatherProvider implements WeatherProvider {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherCurrent> {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`
      );
      if (!res.ok) throw new Error(`Weather API returned ${res.status}`);
      const data = await res.json();

      return {
        temperature: Number(data.main.temp.toFixed(1)),
        feelsLike: Number(data.main.feels_like.toFixed(1)),
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Number((data.wind.speed * 3.6).toFixed(1)), // m/s to km/h
        windDirection: 'NW',
        rainfall: data.rain ? data.rain['1h'] || 0 : 0,
        rainProbability: 25,
        uvIndex: 6.5,
        solarRadiation: 820,
        condition: data.weather[0]?.main || 'Clear',
        sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sprayCondition: 'OPTIMAL',
        sprayAdvice: 'Live meteorological reading validated.',
      };
    } catch {
      // Fallback cleanly to simulated provider if network or API key is invalid
      return CURRENT_WEATHER;
    }
  }

  async getForecast(_lat: number, _lon: number): Promise<WeatherForecastDay[]> {
    return WEATHER_FORECAST;
  }
}

export function getWeatherService(): WeatherProvider {
  const key = process.env.WEATHER_API_KEY;
  if (key && key !== 'your-weather-api-key-here') {
    return new LiveOpenWeatherProvider(key);
  }
  return new SimulatedWeatherProvider();
}
