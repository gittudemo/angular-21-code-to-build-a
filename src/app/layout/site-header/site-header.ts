import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';

@Component({
  selector: 'app-site-header',
  standalone: true,
  templateUrl: './site-header.html',
  styleUrl: './site-header.css'
})
export class SiteHeaderComponent {
  protected readonly catalog = inject(DoorCatalogService);
}
