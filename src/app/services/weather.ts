import { Service, signal } from '@angular/core';

interface CurrentWeather {
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
}

interface WeatherResponse {
  current: CurrentWeather;
}

@Service()
export class WeatherService {
  readonly weather = signal<CurrentWeather | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  async fetchWeather(latitude: number, longitude: number): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: 'temperature_2m,relative_humidity_2m,weather_code',
      });

      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

      if (!response.ok) throw new Error(`Weather request failed (${response.status})`);

      const data = (await response.json()) as WeatherResponse;
      this.weather.set(data.current);
    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : 'Weather request failed'
      );
    } finally {
      this.loading.set(false);
    }
  }
}
