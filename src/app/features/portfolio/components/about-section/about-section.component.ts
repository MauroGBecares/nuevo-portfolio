import { Component, Input } from '@angular/core';
import { LocalizedText } from '../../models/portfolio.models';

@Component({
  selector: 'app-about-section',
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss'
})
export class AboutSectionComponent {
  @Input({ required: true }) sectionLabel!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) paragraphA!: string;
  @Input({ required: true }) paragraphB!: string;
  @Input({ required: true }) focusLabel!: string;
  @Input({ required: true }) focusAreas!: LocalizedText[];
  @Input({ required: true }) textFn!: (copy: LocalizedText) => string;
}
