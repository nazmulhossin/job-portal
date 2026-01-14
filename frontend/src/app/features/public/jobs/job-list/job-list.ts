import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideSearch } from '@ng-icons/lucide';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-jobs',
  imports: [CommonModule, BrnSelectImports, HlmButtonImports, HlmCardImports, HlmCollapsibleImports, HlmIconImports, HlmInputGroupImports, HlmSelectImports, NgIcon],
  providers: [provideIcons({ lucideSearch, lucideChevronDown })],
  templateUrl: './job-list.html'
})
export class JobList {
  jobs = [
    {
      "id": "JOB-1001",
      "title": "Frontend Developer (Angular)",
      "company": {
        "id": "COMP-201",
        "name": "TechNova Ltd",
        "logoUrl": "/assets/companies/technova.png"
      },
      "location": "Dhaka, Bangladesh",
      "jobType": "Full Time",
      "workMode": "Onsite",
      "experience": {
        "min": 2,
        "max": 4
      },
      "salary": {
        "type": "Range",
        "min": 60000,
        "max": 90000,
        "currency": "BDT"
      },
      "deadline": "2026-01-20",
      "education": "Bachelor of Science (BSc) in Computer Science or related field"
    },
    {
      "id": "JOB-1002",
      "title": "Backend Developer (.NET Core)",
      "company": {
        "id": "COMP-202",
        "name": "CloudSoft Solutions",
        "logoUrl": "/assets/companies/cloudsoft.png"
      },
      "location": "Remote",
      "jobType": "Full Time",
      "workMode": "Remote",
      "experience": {
        "min": 4,
        "max": 7
      },
      "salary": {
        "type": "Negotiable"
      },
      "deadline": "2026-01-25",
      "education": "Bachelor’s degree in Computer Science, Software Engineering, or equivalent"
    },
    {
      "id": "JOB-1003",
      "title": "Junior Software Engineer",
      "company": {
        "id": "COMP-203",
        "name": "NextGen IT",
        "logoUrl": "/assets/companies/nextgen.png"
      },
      "location": "Chattogram, Bangladesh",
      "jobType": "Full Time",
      "workMode": "Hybrid",
      "experience": {
        "min": 0,
        "max": 1,
        "unit": "years"
      },
      "salary": {
        "type": "Range",
        "min": 30000,
        "max": 45000,
        "currency": "BDT"
      },
      "deadline": "2026-01-15",
      "education": "Bachelor’s degree in Computer Science or relevant discipline"
    },
    {
      "id": "JOB-1004",
      "title": "UI/UX Designer",
      "company": {
        "id": "COMP-204",
        "name": "PixelCraft Studio",
        "logoUrl": "/assets/companies/pixelcraft.png"
      },
      "location": "Dhaka, Bangladesh",
      "jobType": "Contract",
      "workMode": "Onsite",
      "experience": {
        "min": 3,
        "max": 5
      },
      "salary": {
        "type": "Negotiable"
      },
      "deadline": "2026-01-18",
      "education": "Bachelor’s degree in Design, Fine Arts, or related field"
    },
    {
      "id": "JOB-1005",
      "title": "DevOps Engineer",
      "company": {
        "id": "COMP-205",
        "name": "InfraStack",
        "logoUrl": "/assets/companies/infrastack.png"
      },
      "location": "Remote",
      "jobType": "Full Time",
      "workMode": "Remote",
      "experience": {
        "min": 5,
        "max": 8
      },
      "salary": {
        "type": "Range",
        "min": 150000,
        "max": 220000,
        "currency": "BDT"
      },
      "deadline": "2026-01-22",
      "education": "Bachelor’s degree in Computer Science, IT, or equivalent experience"
    }
  ];
}
