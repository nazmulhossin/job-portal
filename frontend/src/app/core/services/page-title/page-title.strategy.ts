import { Injectable } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { RouterStateSnapshot, TitleStrategy } from "@angular/router";

@Injectable({ providedIn: 'root' })
export class CustomTitleStrategy extends TitleStrategy {
  private readonly appName = 'HireMe';
  private readonly separator = ' - ';

  constructor(private readonly title: Title) {
    super();
  }

  override updateTitle(routerState: RouterStateSnapshot): void {
    const title = this.buildTitle(routerState);

    if (title !== undefined) {
      // If title exists, append the app name
      this.title.setTitle(`${title}${this.separator}${this.appName}`);
    } else {
      // If no title, just show app name
      this.title.setTitle(this.appName);
    }
  }
}