import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-description',
  template: `
    <p [class]="cardDescriptionClasses">
      <ng-content></ng-content>
    </p>
  `
})
export class CardDescription {
  customClass = input<string>('');

  get cardDescriptionClasses() {
    return [
      'text-text-tertiary text-sm',
      this.customClass()
    ]
      .filter(Boolean)
      .join(' ');
  }
}