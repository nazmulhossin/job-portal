import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Home } from './features/public/home/home';
import { Login } from './features/auth/login/login';
import { RecruiterRegister } from './features/auth/register/recruiter-register/recruiter-register';
import { JobSeekerRegister } from './features/auth/register/job-seeker-register/job-seeker-register';
import { JobList } from './features/public/jobs/job-list/job-list';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'job-list', component: JobList},
      { path: 'login', component: Login},
      { path: 'register', component: JobSeekerRegister},
      { path: 'recruiter/register', component: RecruiterRegister}
    ]
  },
  

];
