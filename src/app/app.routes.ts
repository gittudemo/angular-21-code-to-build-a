import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'DoorCraft Studio | Premium Wooden Doors'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
