import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HoroscopeShare } from './horoscope-share';

describe('HoroscopeShare', () => {
  let component: HoroscopeShare;
  let fixture: ComponentFixture<HoroscopeShare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoroscopeShare],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HoroscopeShare);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
