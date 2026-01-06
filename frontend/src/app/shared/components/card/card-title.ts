import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-title',
  template: `
    <h3 [class]="cardTitleClasses">
      <ng-content></ng-content>
    </h3>
  `,
})
export class CardTitle {
  customClass = input<string>('');

  get cardTitleClasses() {
    return [
      'leading-none font-semibold',
      this.customClass()
    ]
      .filter(Boolean)
      .join(' ');
  }
}