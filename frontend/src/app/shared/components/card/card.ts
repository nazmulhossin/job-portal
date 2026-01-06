import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  template: `
    <div [class]="cardClasses">
      <ng-content></ng-content>
    </div>
  `
})
export class Card {
  variant = input<'default' | 'elevated' | 'flat'>('default');
  clickable = input<boolean>(false);
  customClass = input<string>('');

  get cardClasses() {
    return [
      'bg-card-bg text-text-primary flex flex-col gap-6 rounded-md py-6',
      this.variantClass(),
      this.clickableClass(),
      this.customClass(),
    ]
      .filter(Boolean)
      .join(' ');
  };

  private variantClass() {
    return {
      default: 'border border-border-default',
      elevated: 'border border-border-default shadow-sm',
      flat: 'border-0 shadow-none',
    }[this.variant()];
  }

  private clickableClass() {
    return this.clickable()
      ? 'cursor-pointer active:scale-[0.99]'
      : '';
  }
}
