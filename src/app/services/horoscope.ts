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

const CHINESE_NEW_YEAR: Record<number, string> = {
  2000: '2000-02-05',
  2001: '2001-01-24',
  2002: '2002-02-12',
  2003: '2003-02-01',
  2004: '2004-01-22',
  2005: '2005-02-09',
  2006: '2006-01-29',
  2007: '2007-02-18',
  2008: '2008-02-07',
  2009: '2009-01-26',
  2010: '2010-02-14',
  2011: '2011-02-03',
  2012: '2012-01-23',
  2013: '2013-02-10',
  2014: '2014-01-31',
  2015: '2015-02-19',
  2016: '2016-02-08',
  2017: '2017-01-28',
  2018: '2018-02-16',
  2019: '2019-02-05',
  2020: '2020-01-25',
  2021: '2021-02-12',
  2022: '2022-02-01',
  2023: '2023-01-22',
  2024: '2024-02-10',
  2025: '2025-01-29',
  2026: '2026-02-17',
  2027: '2027-02-06',
  2028: '2028-01-26',
  2029: '2029-02-13',
  2030: '2030-02-03',
  2031: '2031-01-23',
  2032: '2032-02-11',
  2033: '2033-01-31',
  2034: '2034-02-19',
  2035: '2035-02-08',
};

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
    const newYearDate = CHINESE_NEW_YEAR[birthYear];

    if (!newYearDate) {
      this.error.set('This demo supports birthdays from 2000 through 2035.');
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
