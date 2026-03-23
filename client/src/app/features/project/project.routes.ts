import { Routes } from '@angular/router';
import { ProjectComponent } from './project.component';

export const projectRoutes: Routes = [
  {
    path: '',
    component: ProjectComponent,
    data: { dashboardData: 'This is data from Dashboard (parent) to Project (child)' }
  }
];
