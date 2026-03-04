import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'food-order', component: DashboardComponent },
      { path: 'manage-menu', component: DashboardComponent },
      { path: 'customer-review', component: DashboardComponent },
      { path: 'settings', component: DashboardComponent },
      { path: 'payment', component: DashboardComponent },
      { path: 'accounts', component: DashboardComponent },
      { path: 'help', component: DashboardComponent },
    ],
  },
];
