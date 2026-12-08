import { Component } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-project-section',
  imports: [IconComponent],
  templateUrl: './project-section.component.html',
  styleUrl: './project-section.component.scss',
})
export class ProjectSectionComponent {
  readonly projects = PROJECTS.map((project) => ({
    ...project,
    srcset: `${project.image.replace(/\.webp$/, '-480.webp')} 480w, ${project.image} 800w`,
  }));
}
