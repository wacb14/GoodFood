import { Component, inject } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [NgClass],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  menuService = inject(MenuService);

  visibleSearch = false;
  user = {
    avatar: 'burger.png',
    nickname: 'Delicious Burger',
  };

  toggleMenu() {
    this.menuService.toggleMenu();
  }
  openSearch() {
    this.visibleSearch = true;
  }
  closeSearch() {
    this.visibleSearch = false;
  }
}
