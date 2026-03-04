import { Component } from '@angular/core';
interface Food {
  image?: string;
  name: string;
  price?: number;
}
@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  foods: Food[] = [
    { image: 'burger.png', name: 'Fresh Salad Bowl', price: 45000 },
    { image: 'burger.png', name: 'Chicken Noodles', price: 75000 },
    { image: 'burger.png', name: 'Smoothie Fruits', price: 45000 },
    { image: 'burger.png', name: 'Hot Chicken Wings', price: 45000 },
  ];
}
