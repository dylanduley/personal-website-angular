import { Component, computed, input } from '@angular/core';

const PATHS = {
  roll: [
    'M0 34 C 180 8, 360 8, 540 32 S 900 70, 1080 44 S 1340 8, 1440 24 V100 H0 Z',
    'M0 56 C 200 28, 420 36, 620 56 S 1000 88, 1200 60 S 1380 38, 1440 46 V100 H0 Z',
    'M0 74 C 240 54, 480 58, 720 76 S 1200 98, 1440 70 V100 H0 Z',
  ],
  rise: [
    'M0 66 C 360 74, 720 60, 1000 36 S 1300 4, 1440 2 V100 H0 Z',
    'M0 80 C 380 86, 760 74, 1040 52 S 1320 22, 1440 20 V100 H0 Z',
    'M0 92 C 420 96, 820 88, 1100 70 S 1340 44, 1440 40 V100 H0 Z',
  ],
};

@Component({
  selector: 'app-wave',
  template: `
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="wave-back" [attr.d]="paths()[0]" />
      <path class="wave-mid" [attr.d]="paths()[1]" />
      <path class="wave-front" [attr.d]="paths()[2]" />
      <rect class="wave-front" x="0" y="98" width="1440" height="12" />
    </svg>
  `,
  styles: `
    :host {
      position: absolute;
      left: 0;
      right: 0;
      bottom: -2px;
      z-index: 2;
      display: block;
      height: var(--wave-h, clamp(44px, 6vw, 96px));
      pointer-events: none;
    }

    :host(.flip) {
      top: -2px;
      bottom: auto;
      transform: scaleY(-1);
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .wave-back {
      fill: color-mix(in srgb, var(--wave-a, var(--c-cyan)) 35%, transparent);
    }

    .wave-mid {
      fill: color-mix(in srgb, var(--wave-b, var(--c-seafoam)) 45%, transparent);
    }

    .wave-front {
      fill: var(--wave-fill, var(--bg));
    }
  `,
})
export class WaveComponent {
  readonly variant = input<keyof typeof PATHS>('roll');
  protected readonly paths = computed(() => PATHS[this.variant()]);
}
