import { Component, Input } from '@angular/core';
import { LocalizedText, Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-projects-section',
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss'
})
export class ProjectsSectionComponent {
  @Input({ required: true }) sectionLabel!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) projects!: Project[];
  @Input({ required: true }) websiteLabel!: string;
  @Input({ required: true }) repositoryLabel!: string;
  @Input({ required: true }) contactApiLabel!: string;
  @Input({ required: true }) textFn!: (copy: LocalizedText) => string;
}
