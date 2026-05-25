import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  protected readonly catalog = inject(DoorCatalogService);
}
