import { Component } from '@angular/core';
import { PortfolioPageComponent } from './features/portfolio/pages/portfolio-page.component';

@Component({
  selector: 'app-root',
  imports: [PortfolioPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
