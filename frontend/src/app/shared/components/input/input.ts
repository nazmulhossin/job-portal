import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-input',
  standalone: true,
  template: `
    <input
      [type]="type()"
      [placeholder]="placeholder()"
      [value]="value()"
      (input)="onInput($event)"
      [disabled]="disabled()"
      [attr.aria-invalid]="ariaInvalid() || null"
      [class]="inputClasses"
    />
  `,
})
export class Input {
  type = input<'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'file'>('text');
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);
  customClass = input<string>('');
  ariaInvalid = input<boolean>(false);

  // Two-way binding support
  value = model<string>('');

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.value.set(value);
  }

  get inputClasses() {
    return [
      'placeholder:text-text-muted border border-input-border h-9 w-full min-w-0 rounded-sm bg-transparent px-3 py-1 text-text-primary shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      'focus-visible:border-input-ring focus-visible:ring-input-ring/50 focus-visible:ring-[2px]',
      this.errorClasses(),
      this.customClass()
    ]
    .filter(Boolean)
    .join(' ');
  }

  private errorClasses() {
    return this.ariaInvalid() 
    ? 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive' 
    : '';
  }
}