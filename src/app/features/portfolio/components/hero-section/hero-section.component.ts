import { Component, Input } from '@angular/core';
import { LocalizedText, Metric } from '../../models/portfolio.models';

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss'
})
export class HeroSectionComponent {
  @Input({ required: true }) headline!: string;
  @Input({ required: true }) role!: string;
  @Input({ required: true }) eyebrow!: string;
  @Input({ required: true }) availability!: string;
  @Input({ required: true }) intro!: string;
  @Input({ required: true }) primaryActionLabel!: string;
  @Input({ required: true }) secondaryActionLabel!: string;
  @Input({ required: true }) emailHref!: string;
  @Input({ required: true }) metrics!: Metric[];
  @Input({ required: true }) textFn!: (copy: LocalizedText) => string;
  @Input({ required: true }) location!: string;
  @Input({ required: true }) status!: string;
}
