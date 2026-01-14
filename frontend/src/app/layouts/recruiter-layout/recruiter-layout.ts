import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-recruiter-layout',
  imports: [RouterOutlet],
  templateUrl: './recruiter-layout.html',
  styleUrl: './recruiter-layout.css'
})
export class RecruiterLayout {
  isSidebarCollapsed = signal(false);

  toggleSidebar() {
    this.isSidebarCollapsed.update(v => !v);
  }
}
