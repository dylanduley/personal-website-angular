import { Component } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { SectionHeaderComponent } from '../section-header/section-header.component';
import { SKILL_GROUPS } from '../../data/skills';
import { TECH_ICONS } from '../../data/tech-icons';

@Component({
  selector: 'app-skill-section',
  imports: [IconComponent, SectionHeaderComponent],
  templateUrl: './skill-section.component.html',
  styleUrl: './skill-section.component.scss',
})
export class SkillSectionComponent {
  readonly skillGroups = SKILL_GROUPS;
  readonly logos = TECH_ICONS;
}
