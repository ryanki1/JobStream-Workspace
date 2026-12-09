import { Route } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list.component';
import { CreateJobComponent } from './components/create-job/create-job.component';
import { LoginComponent } from '@jobstream-workspace/shared-ui';
import { USER_ROLES } from 'node_modules/@jobstream-workspace/api-types/src/lib/generated';

export const appRoutes: Route[] = [
  {
    path: 'company',
    title: 'Company',
    children: [
      {
        path: 'job-list',
        component: JobListComponent,
        title: 'Job Posting List',
      },
      {
        path: 'job-create',
        component: CreateJobComponent,
        title: 'Create Job Posting',
      },
      {
        path: 'login', // TODO [kr] to move to own candidate app & candidate routes
        component: LoginComponent,
        title: 'Company Login - JobStream',
        data: {
          role: USER_ROLES.Company
        },
        pathMatch: 'full',
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ],
  },
];
