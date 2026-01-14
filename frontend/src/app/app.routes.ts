import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Home } from './features/public/home/home';
import { Login } from './features/auth/login/login';
import { RecruiterRegister } from './features/auth/register/recruiter-register/recruiter-register';
import { JobSeekerRegister } from './features/auth/register/job-seeker-register/job-seeker-register';
import { JobList } from './features/public/jobs/job-list/job-list';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { AdminDashboard } from './features/admin/admin-dashboard/admin-dashboard';
import { JobDetails } from './features/public/jobs/job-details/job-details';
import { JobSeekerDashboard } from './features/job-seeker/job-seeker-dashboard/job-seeker-dashboard';
import { JobSeekerLayout } from './layouts/job-seeker-layout/job-seeker-layout';
import { RecruiterLayout } from './layouts/recruiter-layout/recruiter-layout';
import { RecruiterDashboard } from './features/recruiter/recruiter-dashboard/recruiter-dashboard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },
      { path: 'home', component: Home, title: 'Home' },
      { path: 'login', component: Login, title: 'Login' },
      { path: 'register', component: JobSeekerRegister, title: 'Create Account' },
      { path: 'recruiter/register', component: RecruiterRegister, title: 'Create Account (Recruiter)' },
      { path: 'jobs', component: JobList, title: 'Jobs' },
      { path: 'jobs/details', component: JobDetails, title: 'Job Details' },
    ]
  },
  {
    path: 'job-seeker',
    component: JobSeekerLayout,
    children: [
      { path: 'dashboard', component: JobSeekerDashboard, title: 'Job Seeker Dashboard'}
    ]
  },
  {
    path: 'recruiter',
    component: RecruiterLayout,
    children: [
      { path: 'dashboard', component: RecruiterDashboard, title: 'Recruiter Dashboard'}
    ]
  },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: 'dashboard', component: AdminDashboard, title: 'Dashboard'}
    ]
  }
];
