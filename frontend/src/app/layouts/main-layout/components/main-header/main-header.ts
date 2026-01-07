import { Component, ElementRef, HostListener, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';


@Component({
  selector: 'app-main-header',
  imports: [RouterLink, HlmButtonImports],
  templateUrl: './main-header.html',
})
export class MainHeader {
  showAccountMenu = signal(false);
  showMobileMenu = signal(false);
  accountMenu = viewChild<ElementRef>('accountMenu');

  toggleAccountMenu() {
    this.showAccountMenu.update(val => !val);
  }

  toggleMobileMenu() {
    this.showMobileMenu.update(val => !val);
  }

  // Close dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const accountMenuElement = this.accountMenu()?.nativeElement;

    if (accountMenuElement && !accountMenuElement.contains(event.target as Node)) {
      this.showAccountMenu.set(false);
    }
  }

  // Close on Escape key (professional)
  @HostListener('document:keydown.escape')
  onEscape() {
    this.showAccountMenu.set(false);
  }
}
