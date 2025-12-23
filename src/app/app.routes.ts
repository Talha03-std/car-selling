import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CarList } from './car-list/car-list';
import { AddCar } from './add-car/add-car';
import { NotFound } from './not-found/not-found';
import { Navbar } from './navbar/navbar';
import { About } from './about/about';

export const routes: Routes = [
     { path: '', component: Home },
  { path: 'cars', component: CarList },
  { path: 'add-car', component: AddCar },
  {path: 'navbar' , component:Navbar},
  { path: 'about', component: About },
  { path: '**', component: NotFound}
];
