import { Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { HoroscopeService } from '../../services/horoscope';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-horoscope',
  styleUrl: './horoscope.css',
  templateUrl: './horoscope.html',
})
export class Horoscope {
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  readonly horoscope = inject(HoroscopeService);
  readonly shareUrl = signal<string | null>(null);
  readonly shareMessage = signal<string | null>(null);

  async createShareLink(): Promise<void> {
    const result = this.horoscope.result();
    if (!result) return;

    const tree = this.router.createUrlTree(['/share'], {
      queryParams: {
        animal: result.animal,
        element: result.element,
        reading: result.reading,
      },
    });

    const appPath = this.location.prepareExternalUrl(
      this.router.serializeUrl(tree)
    );
    const url = new URL(appPath, window.location.origin).href;

    this.shareUrl.set(url);

    try {
      await navigator.clipboard.writeText(url);
      this.shareMessage.set('Link copied!');
    } catch {
      this.shareMessage.set('Copy failed-copy the link shown below.');
    }
  }
}
