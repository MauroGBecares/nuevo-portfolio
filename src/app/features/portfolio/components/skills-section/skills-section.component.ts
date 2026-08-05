import { Component, Input } from '@angular/core';
import { LocalizedText, SkillCategory } from '../../models/portfolio.models';

@Component({
  selector: 'app-skills-section',
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.scss'
})
export class SkillsSectionComponent {
  @Input({ required: true }) sectionLabel!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) subtitle!: string;
  @Input({ required: true }) skills!: SkillCategory[];
  @Input({ required: true }) textFn!: (copy: LocalizedText) => string;
}
