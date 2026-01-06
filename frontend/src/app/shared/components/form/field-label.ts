import { Component, input } from '@angular/core';

@Component({
  selector: 'app-field-label ',
  standalone: true,
  template: `
    <label class="text-sm font-medium text-text-primary">
      <ng-content />
    </label>
  `,
})
export class FieldLabel {
  
}