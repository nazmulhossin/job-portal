import { Component } from '@angular/core';
import { MainHeader } from "../main-layout/components/main-header/main-header";
import { MainFooter } from "../main-layout/components/main-footer/main-footer";
import { RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideActivity, lucideLayoutDashboard, lucideUserRoundCog } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-job-seeker-layout',
  imports: [MainHeader, MainFooter, RouterOutlet, HlmButtonImports, NgIcon],
  providers: [provideIcons({ lucideLayoutDashboard, lucideUserRoundCog, lucideActivity })],
  templateUrl: './job-seeker-layout.html'
})
export class JobSeekerLayout {

}
