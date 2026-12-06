import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-datetime',
  styleUrl: './datetime.css',
  templateUrl: './datetime.html',
})
export class Datetime {
  render() {
    return new Date(Date.now());
  }
}
