import { Component, input } from '@angular/core';
import { Product } from '../../core/door-catalog.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
