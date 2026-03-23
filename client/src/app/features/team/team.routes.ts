import { Routes } from '@angular/router';
import { TeamComponent } from './team.component';

export const teamRoutes: Routes = [
  {
    path: 'teams',
    component: TeamComponent,
    children: [
      {
        path: 'project',
        loadChildren: () => import('../project/project.routes').then(m => m.projectRoutes)
      }
    ]
  }
];
