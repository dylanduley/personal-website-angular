import { Component } from '@angular/core';
import { PageBannerComponent } from '../../components/page-banner/page-banner.component';
import { ProjectSectionComponent } from '../../components/project-section/project-section.component';

@Component({
  selector: 'app-portfolio',
  imports: [PageBannerComponent, ProjectSectionComponent],
  templateUrl: './portfolio.component.html',
})
export class PortfolioComponent {}
