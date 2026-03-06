import { Component, effect, inject } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';
import { RouterOutlet } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [SidebarComponent, HeaderComponent, RouterOutlet, NgClass],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  menuService = inject(MenuService);
  hiddenMenu = false;
  constructor() {
    effect(() => {
      this.hiddenMenu = this.menuService.getMenuStatus();
    });
  }
  toggleMenu() {
    this.menuService.toggleMenu();
  }
}
