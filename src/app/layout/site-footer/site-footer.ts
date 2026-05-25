import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css'
})
export class SiteFooterComponent {
  protected readonly catalog = inject(DoorCatalogService);
}
