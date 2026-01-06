import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'app-backdrop',
  imports: [],
  templateUrl: './backdrop.html',
})
export class Backdrop {
  visible = input<boolean>(false);
  closeOnClick = input<boolean>(true);
  zIndex = input<number>(20);
  extraClass = input<string>('');

  backdropClick = output<void>();

  // Handle escape key press
  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.visible() && this.closeOnClick()) {
      this.backdropClick.emit();
    }
  }
}
