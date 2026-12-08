import { Component, input } from '@angular/core';
import { WaveComponent } from '../wave/wave.component';

@Component({
  selector: 'app-page-banner',
  imports: [WaveComponent],
  templateUrl: './page-banner.component.html',
  styleUrl: './page-banner.component.scss',
})
export class PageBannerComponent {
  readonly label = input('');
  readonly heading = input('');
  readonly subtitle = input('');
}
