import { Component } from '@angular/core';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { RouterLink } from "@angular/router";
import { NavMain } from "./sections/nav-main";
import { NavProjects } from "./sections/nav-projects";
import { NavSecondary } from "./sections/nav-secondary";
import { NavUser } from "./sections/nav-user";

@Component({
  selector: 'app-admin-sidebar',
  imports: [HlmSidebarImports, RouterLink, NavMain, NavProjects, NavSecondary, NavUser],
  templateUrl: './admin-sidebar.html'
})
export class AdminSidebar {
  protected readonly data = {
    user: {
      name: 'HireMe',
      email: 'support@hireme.com',
      avatar: '/hire-me-logo-icon.png',
    },
    navMain: [
      {
        title: 'User Management',
        icon: 'lucideSquareTerminal',
        isActive: true,
        items: [
          {
            title: 'Job Seekers',
            url: '.',
          },
          {
            title: 'Recruiters',
            url: '.',
          },
          {
            title: 'Suspended Users',
            url: '.',
          },
        ],
      },
      {
        title: 'Job Management',
        icon: 'lucideBot',
        items: [
          {
            title: 'All Job Posts',
            url: '.',
          },
          {
            title: 'Reported Jobs',
            url: '.',
          },
          {
            title: 'Block Job Posts',
            url: '.',
          },
        ],
      },
      {
        title: 'System Management',
        icon: 'lucideBookOpen',
        items: [
          {
            title: 'Skill Management',
            url: '.',
          },
          {
            title: 'Job Categories',
            url: '.',
          },
          {
            title: 'Industry Types',
            url: '.',
          },
        ],
      },
      {
        title: 'Settings',
        icon: 'lucideSettings2',
        items: [
          {
            title: 'General',
            url: '.',
          },
          {
            title: 'Team',
            url: '.',
          },
        ],
      },
    ],
    navSecondary: [
      {
        title: 'Support',
        url: '.',
        icon: 'lucideLifeBuoy',
      },
      {
        title: 'Feedback',
        url: '.',
        icon: 'lucideSend',
      },
    ],
    projects: [
      {
        name: 'Reports',
        url: '.',
        icon: 'lucideFrame',
      },
      {
        name: 'Sales & Marketing',
        url: '.',
        icon: 'lucideChartPie',
      },
      {
        name: 'Travel',
        url: '.',
        icon: 'lucideMap',
      },
    ],
  };
}
