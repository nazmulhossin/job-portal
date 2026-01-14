import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { AdminSidebar } from "./components/admin-sidebar/admin-sidebar";
import { AdminHeader } from "./components/admin-header/admin-header";

@Component({
  selector: 'app-admin-layout',
  imports: [HlmSidebarImports, RouterOutlet, AdminSidebar, AdminHeader],
  templateUrl: './admin-layout.html'
})
export class AdminLayout {

}
