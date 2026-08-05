import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss'
})
export class ContactSectionComponent {
  @Input({ required: true }) sectionLabel!: string;
  @Input({ required: true }) kicker!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) description!: string;
  @Input({ required: true }) email!: string;
  @Input({ required: true }) emailHref!: string;
  @Input({ required: true }) linkedInHref!: string;
  @Input({ required: true }) githubHref!: string;
}
