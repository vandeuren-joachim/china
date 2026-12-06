import { Component, inject } from '@angular/core';
import { Datetime } from '../../components/datetime/datetime';
import { Weather } from '../../components/weather/weather';
import { Horoscope } from '../../components/horoscope/horoscope';

@Component({
  imports: [Datetime, Weather, Horoscope],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

}
