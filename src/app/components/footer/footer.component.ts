import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { WaveComponent } from '../wave/wave.component';
import { NAV_LINKS } from '../../data/navigation';
import { SOCIAL_LINKS } from '../../data/social';

@Component({
  selector: 'app-footer',
  imports: [IconComponent, RouterLink, WaveComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly socialLinks = SOCIAL_LINKS;
  readonly links = NAV_LINKS;

  scrollToTop(): void {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}
