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
      { path: '', component: Home },
      { path: 'home', component: Home, title: 'Home' },
      { path: 'job-list', component: JobList, title: 'Job List' },
      { path: 'login', component: Login, title: 'Login' },
      { path: 'register', component: JobSeekerRegister, title: 'Create Account' },
      { path: 'recruiter/register', component: RecruiterRegister, title: 'Create Account (Recruiter)' }
    ]
  },
];
