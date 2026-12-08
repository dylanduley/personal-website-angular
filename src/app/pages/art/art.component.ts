import { Component } from '@angular/core';
import { PageBannerComponent } from '../../components/page-banner/page-banner.component';
import { ArtGalleryComponent } from '../../components/art-gallery/art-gallery.component';

@Component({
  selector: 'app-art',
  imports: [PageBannerComponent, ArtGalleryComponent],
  templateUrl: './art.component.html',
})
export class ArtComponent {}
