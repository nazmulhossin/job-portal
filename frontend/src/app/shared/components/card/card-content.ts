import { Component } from '@angular/core';

@Component({
  selector: 'app-card-content',
  template: `<div class="mt-2"><ng-content></ng-content></div>`,
})
export class CardContent {

}