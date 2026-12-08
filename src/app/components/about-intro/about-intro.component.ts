import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { FACTS } from '../../data/facts';

@Component({
  selector: 'app-about-intro',
  imports: [IconComponent, RouterLink],
  templateUrl: './about-intro.component.html',
  styleUrl: './about-intro.component.scss',
})
export class AboutIntroComponent {
  readonly facts = FACTS;
}
