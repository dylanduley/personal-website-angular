import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../section-header/section-header.component';
import { WaveComponent } from '../wave/wave.component';
import { CREDENTIALS, ROLES } from '../../data/experience';
import { TECH_ICONS } from '../../data/tech-icons';

@Component({
  selector: 'app-experience-section',
  imports: [SectionHeaderComponent, WaveComponent],
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.scss',
})
export class ExperienceSectionComponent {
  readonly roles = ROLES;
  readonly credentials = CREDENTIALS;
  readonly logos = TECH_ICONS;
}
