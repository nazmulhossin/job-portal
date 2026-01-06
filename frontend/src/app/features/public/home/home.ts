import { Component } from '@angular/core';
import { Hero } from "./sections/hero/hero";
import { FeaturedCompanies } from "./sections/featured-companies/featured-companies";
import { RecentJobCircular } from "./sections/recent-job-circular/recent-job-circular";

@Component({
  selector: 'app-home',
  imports: [Hero, FeaturedCompanies, RecentJobCircular],
  templateUrl: './home.html',
})
export class Home {

}
