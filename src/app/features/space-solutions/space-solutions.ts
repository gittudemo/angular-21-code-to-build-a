import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';

@Component({
  selector: 'app-space-solutions',
  standalone: true,
  templateUrl: './space-solutions.html',
  styleUrl: './space-solutions.css'
})
export class SpaceSolutionsComponent {
  protected readonly catalog = inject(DoorCatalogService);
}
