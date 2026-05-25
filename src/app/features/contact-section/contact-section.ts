import { Component, inject } from '@angular/core';
import { DoorCatalogService } from '../../core/door-catalog.service';
import { InquiryService } from '../../core/inquiry.service';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css'
})
export class ContactSectionComponent {
  protected readonly catalog = inject(DoorCatalogService);
  protected readonly inquiry = inject(InquiryService);

  protected textValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }
}
