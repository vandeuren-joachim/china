import { HoroscopeService } from './horoscope';

describe('HoroscopeService', () => {
  let service: HoroscopeService;

  beforeEach(() => {
    service = new HoroscopeService();
  });

  it('calculates the zodiac for birthdays before and on Chinese New Year in 1904', () => {
    service.calculate('1904-02-15');

    expect(service.result()).toMatchObject({
      animal: 'Rabbit',
      element: 'Water',
    });

    service.calculate('1904-02-16');

    expect(service.result()).toMatchObject({
      animal: 'Dragon',
      element: 'Wood',
    });
  });

  it('accepts the earliest supported birthday', () => {
    service.calculate('1904-01-01');

    expect(service.result()).not.toBeNull();
    expect(service.error()).toBeNull();
  });

  it('rejects birthdays before the supported range', () => {
    service.calculate('1903-12-31');

    expect(service.result()).toBeNull();
    expect(service.error()).toBe('Please enter a birthday from 1904 through 2035.');
  });
});
