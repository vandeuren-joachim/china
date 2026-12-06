import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-horoscope-share',
  styleUrl: './horoscope-share.css',
  templateUrl: './horoscope-share.html',
})
export class HoroscopeShare {
  private readonly route = inject(ActivatedRoute);

  readonly animal = this.route.snapshot.queryParamMap.get('animal');
  readonly element = this.route.snapshot.queryParamMap.get('element');
  readonly reading = this.route.snapshot.queryParamMap.get('reading');
}
