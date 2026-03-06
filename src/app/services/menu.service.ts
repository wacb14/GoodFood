import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private hiddenMenu: WritableSignal<boolean> = signal(true);
  toggleMenu() {
    this.hiddenMenu.update((v) => !v);
  }
  getMenuStatus() {
    return this.hiddenMenu();
  }
}
