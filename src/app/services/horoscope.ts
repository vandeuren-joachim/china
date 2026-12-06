import { Service, signal } from '@angular/core';

type Animal =
  | 'Rat'
  | 'Ox'
  | 'Tiger'
  | 'Rabbit'
  | 'Dragon'
  | 'Snake'
  | 'Horse'
  | 'Goat'
  | 'Monkey'
  | 'Rooster'
  | 'Dog'
  | 'Pig';

type ChineseElement = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';

export interface HoroscopeResult {
  animal: Animal;
  element: ChineseElement;
  reading: string;
}

const ANIMALS: readonly Animal[] = [
  'Rat',
  'Ox',
  'Tiger',
  'Rabbit',
  'Dragon',
  'Snake',
  'Horse',
  'Goat',
  'Monkey',
  'Rooster',
  'Dog',
  'Pig',
];

const ELEMENTS: readonly ChineseElement[] = [
  'Metal',
  'Metal',
  'Water',
  'Water',
  'Wood',
  'Wood',
  'Fire',
  'Fire',
  'Earth',
  'Earth',
];

const FEATURES: Record<Animal, string> = {
  Rat: 'resourcefulness',
  Ox: 'steady effort',
  Tiger: 'courage',
  Rabbit: 'diplomacy',
  Dragon: 'confidence',
  Snake: 'intuition',
  Horse: 'independence',
  Goat: 'creativity',
  Monkey: 'curiosity',
  Rooster: 'attention to detail',
  Dog: 'loyalty',
  Pig: 'generosity',
};

const FORTUNES = [
  'could help you make progress on a goal.',
  'may lead to a useful conversation.',
  'is worth putting to good use today.',
];

const EARLIEST_BIRTHDAY = '1904-01-01';
const LATEST_BIRTHDAY = '2035-12-31';

const chineseCalendarFormatter = new Intl.DateTimeFormat('en-u-ca-chinese', {
  calendar: 'chinese',
  month: 'numeric',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function getChineseNewYear(year: number): string | null {
  const firstDay = Date.UTC(year, 0, 1, 12);

  for (let dayOffset = 0; dayOffset < 60; dayOffset++) {
    const date = new Date(firstDay + dayOffset * 24 * 60 * 60 * 1000);
    const parts = chineseCalendarFormatter.formatToParts(date);
    const month = Number(parts.find((part) => part.type === 'month')?.value);
    const day = Number(parts.find((part) => part.type === 'day')?.value);

    if (month === 1 && day === 1) {
      return date.toISOString().slice(0, 10);
    }
  }

  return null;
}

@Service()
export class HoroscopeService {
  readonly result = signal<HoroscopeResult | null>(null);
  readonly error = signal<string | null>(null);

  calculate(birthday: string): void {
    this.result.set(null);
    this.error.set(null);

    const parsedDate = new Date(`${birthday}T00:00:00Z`);
    if (
      !birthday ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== birthday
    ) {
      this.error.set('Please enter a valid birthday.');
      return;
    }

    const birthYear = Number(birthday.slice(0, 4));
    if (birthday < EARLIEST_BIRTHDAY || birthday > LATEST_BIRTHDAY) {
      this.error.set('Please enter a birthday from 1904 through 2035.');
      return;
    }

    const newYearDate = getChineseNewYear(birthYear);
    if (!newYearDate) {
      this.error.set('Unable to determine Chinese New Year for this birthday.');
      return;
    }

    const zodiacYear = birthday < newYearDate ? birthYear - 1 : birthYear;
    const animalIndex = ((zodiacYear - 2020) % 12 + 12) % 12;
    const animal = ANIMALS[animalIndex];
    const element = ELEMENTS[zodiacYear % 10];
    const fortune = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];

    this.result.set({
      animal,
      element,
      reading: `Your ${FEATURES[animal]} ${fortune}`,
    });
  }
}
