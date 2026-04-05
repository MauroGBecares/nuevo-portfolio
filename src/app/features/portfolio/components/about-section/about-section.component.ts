import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-about-section',
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss'
})
export class AboutSectionComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) paragraphA!: string;
  @Input({ required: true }) paragraphB!: string;
}
