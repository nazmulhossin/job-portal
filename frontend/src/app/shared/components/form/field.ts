import { Component, input } from '@angular/core';

@Component({
  selector: 'app-field',
  standalone: true,
  template: `
    <div class="space-y-1">
      <ng-content></ng-content>
    </div>
  `,
})
export class Field {

}
