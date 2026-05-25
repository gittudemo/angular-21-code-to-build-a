import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-finish-studio',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './finish-studio.html',
  styleUrl: './finish-studio.css'
})
export class FinishStudioComponent {
  protected readonly catalog = inject(DoorCatalogService);
}
