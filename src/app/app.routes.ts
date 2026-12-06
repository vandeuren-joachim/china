import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { HoroscopeShare } from './pages/horoscope-share/horoscope-share';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'share', component: HoroscopeShare },
];
