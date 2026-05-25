import { Component } from '@angular/core';
import { ContactSectionComponent } from '../../features/contact-section/contact-section';
import { FinishStudioComponent } from '../../features/finish-studio/finish-studio';
import { HeroComponent } from '../../features/hero/hero';
import { IntroComponent } from '../../features/intro/intro';
import { ProductRangeComponent } from '../../features/product-range/product-range';
import { SpaceSolutionsComponent } from '../../features/space-solutions/space-solutions';
import { VisualizerCtaComponent } from '../../features/visualizer-cta/visualizer-cta';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    IntroComponent,
    ProductRangeComponent,
    SpaceSolutionsComponent,
    FinishStudioComponent,
    VisualizerCtaComponent,
    ContactSectionComponent
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {}
