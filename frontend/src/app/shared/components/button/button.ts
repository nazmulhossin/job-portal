import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
})
export class Button {
  variant = input<'primary' | 'secondary' | 'danger' | 'primary-outline' | 'secondary-outline'>('primary');
  size = input<'default' | 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'icon-sm' | 'icon-lg'>('default');
  extraClass = input<string>('');  // custom Tailwind
  disabled = input<boolean>(false);
  loading = input<boolean>(false);

  clicked = output<Event>();

  get buttonClasses(): string {
    const classes = [
      'btn',
      `btn-${this.variant()}`,
      `btn-${this.size()}`,
      this.disabled() ? 'btn-disabled' : '',
      this.loading() ? 'btn-loading' : '',
      this.extraClass()
    ];
    return classes.filter(c => c).join(' ');
  }

  handleClick(event: Event): void {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit(event);
    }
  }
}
