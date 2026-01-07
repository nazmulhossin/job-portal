import { Component } from '@angular/core';
import { Hero } from "./sections/hero/hero";
import { FeaturedCompanies } from "./sections/featured-companies/featured-companies";
import { RecentJobCircular } from "./sections/recent-job-circular/recent-job-circular";

import { HlmButtonImports } from '@spartan-ng/helm/button';


@Component({
  selector: 'app-home',
  imports: [Hero, FeaturedCompanies, RecentJobCircular, HlmButtonImports],
  templateUrl: './home.html',
})
export class Home {

}
