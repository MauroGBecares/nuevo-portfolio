import { Component, Input } from '@angular/core';
import { Experience, LocalizedText } from '../../models/portfolio.models';

@Component({
  selector: 'app-experience-section',
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.scss'
})
export class ExperienceSectionComponent {
  @Input({ required: true }) sectionLabel!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) experience!: Experience[];
  @Input({ required: true }) textFn!: (copy: LocalizedText) => string;
}
