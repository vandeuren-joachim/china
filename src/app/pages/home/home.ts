import { Component, signal } from '@angular/core';
import { Datetime } from '../../components/datetime/datetime';
import { Weather } from '../../components/weather/weather';
import { Horoscope } from '../../components/horoscope/horoscope';

type HomeTab = 'home' | 'today' | 'zodiac';

@Component({
  imports: [Datetime, Weather, Horoscope],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly activeTab = signal<HomeTab>('home');

  selectTab(tab: HomeTab): void {
    this.activeTab.set(tab);
  }
}
