import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  ABOUT,
  CONTACT_LINKS,
  EXPERIENCE,
  HEADLINE,
  HERO,
  LABELS,
  LOCATION,
  METRICS,
  NAVIGATION,
  PROJECTS,
  ROLE,
  SKILLS,
  STATUS
} from '../data/portfolio.data';
import { Locale, LocalizedText } from '../models/portfolio.models';
import { HeroSectionComponent } from '../components/hero-section/hero-section.component';
import { AboutSectionComponent } from '../components/about-section/about-section.component';
import { SkillsSectionComponent } from '../components/skills-section/skills-section.component';
import { ExperienceSectionComponent } from '../components/experience-section/experience-section.component';
import { ProjectsSectionComponent } from '../components/projects-section/projects-section.component';
import { ContactSectionComponent } from '../components/contact-section/contact-section.component';

@Component({
  selector: 'app-portfolio-page',
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    SkillsSectionComponent,
    ExperienceSectionComponent,
    ProjectsSectionComponent,
    ContactSectionComponent
  ],
  templateUrl: './portfolio-page.component.html',
  styleUrl: './portfolio-page.component.scss'
})
export class PortfolioPageComponent {
  private readonly document = inject(DOCUMENT);

  protected locale: Locale = 'es';

  protected readonly headline = HEADLINE;
  protected readonly role = ROLE;
  protected readonly navigation = NAVIGATION;
  protected readonly hero = HERO;
  protected readonly metrics = METRICS;
  protected readonly about = ABOUT;
  protected readonly labels = LABELS;
  protected readonly skills = SKILLS;
  protected readonly experience = EXPERIENCE;
  protected readonly projects = PROJECTS;
  protected readonly contactLinks = CONTACT_LINKS;
  protected readonly location = LOCATION;
  protected readonly status = STATUS;

  protected setLocale(nextLocale: Locale): void {
    this.locale = nextLocale;
    this.document.documentElement.lang = nextLocale;
  }

  protected text = (copy: LocalizedText): string => copy[this.locale];
}
