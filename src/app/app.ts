import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { Home } from './main/home/home';
import { Benefits } from './main/benefits/benefits';




@Component({
  selector: 'app-root',
  imports: [
    Header, 
    Footer, 
    RouterOutlet,
    Home
    // Benefits
    ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommune');
}
