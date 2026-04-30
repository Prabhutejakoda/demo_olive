import { Component } from '@angular/core';
import { Hero } from './components/hero/hero';
import { AppMockup } from './components/app-mockup/app-mockup';

@Component({
  selector: 'app-home',
  imports: [Hero, AppMockup],
  templateUrl: './home.html'
})
export class HomeComponent {}
