import { Component, input } from '@angular/core';
import { TagComponent } from '../tag/tag.component';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';

@Component({
  selector: 'app-card',
  imports: [TagComponent, IconComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  readonly icon = input<IconName>();
  readonly title = input('');
  readonly description = input('');
  readonly tags = input<string[]>([]);
}
