import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-header',
  template: `
    <div [class]="cardHeaderClasses">
      <ng-content></ng-content>
    </div>
  `,
})
export class CardHeader {
  customClass = input<string>('');

  get cardHeaderClasses() {
    return [
      'grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 [.border-b]:pb-6',
      this.customClass()
    ]
      .filter(Boolean)
      .join(' ');
  }
}