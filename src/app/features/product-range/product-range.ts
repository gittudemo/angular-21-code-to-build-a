import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';
import { ProductCardComponent } from '../../shared/product-card/product-card';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-product-range',
  standalone: true,
  imports: [ProductCardComponent, SectionHeadingComponent],
  templateUrl: './product-range.html',
  styleUrl: './product-range.css'
})
export class ProductRangeComponent {
  protected readonly catalog = inject(DoorCatalogService);
}
