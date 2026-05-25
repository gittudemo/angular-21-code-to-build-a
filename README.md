# DoorCraft Studio - Angular 21 Door Website

This is a responsive Angular 21 website for a premium door brand, inspired by the structure of Mikasa Doors: hero, product range, solutions by space, finish selector, visualizer CTA, and contact form.

The app uses standalone components, reusable UI pieces, injectable services, and Angular signals for catalog state and form state.

Every component keeps TypeScript, HTML, and CSS in separate files for easier reading.

## Run

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

## Build

```bash
npm run build
```

## Customize

- Edit catalog data and selected-finish state in `src/app/core/door-catalog.service.ts`.
- Edit inquiry form state in `src/app/core/inquiry.service.ts`.
- Maintain routes in `src/app/app.routes.ts`.
- Maintain app-level providers in `src/app/app.config.ts`.
- Compose the home page in `src/app/pages/home-page/home-page.html`.
- Update feature sections in `src/app/features`.
- Update reusable UI components in `src/app/shared`.
- Change global tokens in `src/styles.css`.
- Change component-specific layout and responsive CSS beside each component.
