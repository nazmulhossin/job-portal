import { Component } from '@angular/core';
import { MainHeader } from './components/main-header/main-header';
import { MainFooter } from './components/main-footer/main-footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [MainHeader, MainFooter, RouterOutlet],
  templateUrl: './main-layout.html',
})
export class MainLayout {

}
