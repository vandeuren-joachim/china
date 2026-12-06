import { Component, inject } from '@angular/core';
import { HoroscopeService } from '../../services/horoscope';

@Component({
  imports: [],
  selector: 'app-horoscope',
  styleUrl: './horoscope.css',
  templateUrl: './horoscope.html',
})
export class Horoscope {
  readonly horoscope = inject(HoroscopeService);
}
