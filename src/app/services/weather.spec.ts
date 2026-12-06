import { WeatherService } from './weather';

describe('WeatherService', () => {
  let service: WeatherService;

  beforeEach(() => {
    service = new WeatherService();
  });

  it('loads current weather for the requested coordinates', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          current: {
            temperature_2m: 18,
            relative_humidity_2m: 62,
            weather_code: 2,
          },
        }),
      }),
    );

    await service.fetchWeather(51.5, -0.1);

    expect(service.weather()).toEqual({
      temperature_2m: 18,
      relative_humidity_2m: 62,
      weather_code: 2,
    });
    expect(service.error()).toBeNull();
    vi.unstubAllGlobals();
  });
});
