import { computed, Injectable, signal } from '@angular/core';

export type Product = {
  title: string;
  eyebrow: string;
  copy: string;
  image: string;
};

export type Space = {
  name: string;
  detail: string;
};

export type Finish = {
  name: string;
  description: string;
  swatch: string;
};

@Injectable({ providedIn: "root" })
export class DoorCatalogService {
  readonly navItems = signal([
    "Products",
    "Spaces",
    "Finishes",
    "Visualizer",
    "Contact",
  ]);

  readonly products = signal<Product[]>([
    {
      eyebrow: "Certified Performance",
      title: "Fire Rated Door Sets",
      copy: "Engineered timber door sets with tested cores, smoke seals, and coordinated ironmongery for safer commercial and residential projects.",
      image:
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80",
    },
    {
      eyebrow: "Made For Interiors",
      title: "Designer Door Sets",
      copy: "Factory-finished doors in warm veneers, laminates, grooves, and bespoke patterns for homes, hotels, offices, and show apartments.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    },
    {
      eyebrow: "Problem Solvers",
      title: "Speciality Door Sets",
      copy: "Acoustic, moisture-resistant, louvered, vision-panel, and high-traffic door solutions built around practical project requirements.",
      image:
        "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80",
    },

    {
      eyebrow: "Problem Solvers",
      title: "Speciality Door Sets",
      copy: "Acoustic, moisture-resistant, louvered, vision-panel, and high-traffic door solutions built around practical project requirements.",
      image:
        "https://plus.unsplash.com/premium_photo-1676321046448-e491b205c21c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ]);

  readonly spaces = signal<Space[]>([
    {
      name: "Residential",
      detail: "Entrance, bedroom, kitchen, and common-area doors.",
    },
    {
      name: "Commercial",
      detail: "Office cabins, server rooms, washrooms, and exits.",
    },
    {
      name: "Hospitality",
      detail: "Guest rooms, kitchens, passages, and acoustic zones.",
    },
    {
      name: "Healthcare",
      detail: "Durable, hygienic, and dependable door systems.",
    },
    {
      name: "Education",
      detail: "Classrooms, labs, libraries, and circulation areas.",
    },
    {
      name: "Retail",
      detail: "Store entries, back-of-house, and service corridors.",
    },
  ]);

  readonly finishes = signal<Finish[]>([
    {
      name: "Natural Walnut",
      description:
        "A rich real-wood grain for premium living and hospitality spaces.",
      swatch: "linear-gradient(135deg, #3c2015, #9b6235 45%, #d7a05e)",
    },
    {
      name: "White Ash",
      description:
        "A calm pale timber finish that keeps interiors bright and open.",
      swatch: "linear-gradient(135deg, #ece2cf, #cbb891 55%, #faf6eb)",
    },
    {
      name: "Graphite Laminate",
      description: "A durable matte surface for sharp commercial environments.",
      swatch: "linear-gradient(135deg, #171717, #515151)",
    },
    {
      name: "Painted Sage",
      description:
        "A soft painted finish for contemporary rooms and feature doors.",
      swatch: "linear-gradient(135deg, #405747, #9eb09f)",
    },
  ]);

  readonly selectedFinishName = signal("Natural Walnut");

  readonly selectedFinish = computed(() => {
    return (
      this.finishes().find(
        (finish) => finish.name === this.selectedFinishName(),
      ) ?? this.finishes()[0]
    );
  });

  selectFinish(name: string): void {
    this.selectedFinishName.set(name);
  }
}
