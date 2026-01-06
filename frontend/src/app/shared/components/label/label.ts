import { Component, input } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  template: `
    <label [for]="for()" [class]="labelClasses">
      <ng-content></ng-content>
      @if (required()) {
        <span class="text-destructive ml-0.5" aria-hidden="true">*</span>
      }
    </label>
  `,
})
export class Label {
  for = input<string>('');
  required = input<boolean>(false);
  customClass = input<string>('');

  get labelClasses() {
    return [
      'flex items-center gap-2 text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
      this.customClass()
    ]
  }
}
