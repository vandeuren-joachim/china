import { DatePipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-datetime',
  styleUrl: './datetime.css',
  templateUrl: './datetime.html',
})
export class Datetime {
  readonly now = signal(new Date());
  constructor() {
    const timer = setInterval(() => this.now.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
