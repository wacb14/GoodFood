import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
interface Title {
  name: string;
  icon?: string;
  children?: Title[];
  path?: string;
}
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  items: Title[] = [
    {
      name: 'Menu',
      children: [
        {
          name: 'Dashboard',
          icon: 'ri:bar-chart-box-fill',
          path: 'dashboard',
        },
        { name: 'Food Order', icon: 'ion:cart', path: 'food-order' },
        {
          name: 'Manage Menu',
          icon: 'solar:hamburger-menu-bold',
          path: 'manage-menu',
        },
        {
          name: 'Customer Review',
          icon: 'iconamoon:comment-dots-fill',
          path: 'customer-review',
        },
      ],
    },
    {
      name: 'Others',
      children: [
        { name: 'Settings', icon: 'garden:gear-fill-16', path: 'settings' },
        { name: 'Payment', icon: 'solar:wallet-bold', path: 'payment' },
        { name: 'Accounts', icon: 'si:user-fill', path: 'accounts' },
        { name: 'Help', icon: 'mdi:information-slab-box', path: 'help' },
      ],
    },
  ];
}
