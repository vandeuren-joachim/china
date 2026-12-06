import { Component, signal } from '@angular/core';

type ChineseSign =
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

  const SIGN_FEATURES: Record<ChineseSign, string> = {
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
    Pig: 'generosity'
  };

  const FORTUNES = [
    'could help you make progress on a goal.',
    'may lead to a useful conversation.',
    'is worth putting to good use today.'
  ];

@Component({
  imports: [],
  selector: 'app-horoscope',
  styleUrl: './horoscope.css',
  templateUrl: './horoscope.html',
})
export class Horoscope {
  readonly signs = Object.keys(SIGN_FEATURES) as ChineseSign[];
  readonly selectedSign = signal<ChineseSign>('Rat');
  readonly reading = signal<string | null>(null);

  setSign(event: Event) {
    const sign = (event.target as HTMLSelectElement).value;
    if (sign in SIGN_FEATURES)
      this.selectedSign.set(sign as ChineseSign);
  }

  generateReading() {
    const feature = SIGN_FEATURES[this.selectedSign()];
    const fortune = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
    this.reading.set(`Your ${feature} ${fortune}`);
  }
}
