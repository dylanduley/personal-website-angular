import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ARTWORKS, Artwork } from '../../data/artwork';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-art-gallery',
  imports: [IconComponent],
  templateUrl: './art-gallery.component.html',
  styleUrl: './art-gallery.component.scss',
})
export class ArtGalleryComponent {
  readonly artworks = ARTWORKS;

  readonly selected = signal<Artwork | null>(null);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private opener: HTMLElement | null = null;
  private openedByKeyboard = false;

  open(art: Artwork, opener: HTMLElement, event: MouseEvent): void {
    this.opener = opener;
    // detail is 0 when the button was activated with Enter or Space
    this.openedByKeyboard = event.detail === 0;
    this.selected.set(art);
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  onClosed(): void {
    this.selected.set(null);
    if (this.openedByKeyboard) {
      this.opener?.focus();
    } else if (document.activeElement === this.opener) {
      this.opener?.blur();
    }
    this.opener = null;
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
