import { Injectable, signal } from '@angular/core';

export type Inquiry = {
  name: string;
  contact: string;
  project: string;
};

@Injectable({ providedIn: 'root' })
export class InquiryService {
  readonly inquiry = signal<Inquiry>({
    name: '',
    contact: '',
    project: 'Residential'
  });

  updateInquiry(value: Partial<Inquiry>): void {
    this.inquiry.update((current) => ({ ...current, ...value }));
  }
}
