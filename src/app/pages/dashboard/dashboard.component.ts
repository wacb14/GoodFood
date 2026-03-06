import { Component } from '@angular/core';
import { ColumnChartComponent } from '../../components/column-chart/column-chart.component';
import { PieChartComponent } from '../../components/pie-chart/pie-chart.component';
import { LineChartComponent } from '../../components/line-chart/line-chart.component';
import { BallsChartComponent } from '../../components/balls-chart/balls-chart.component';
interface Food {
  image?: string;
  name: string;
  price?: number;
}
@Component({
  selector: 'app-dashboard',
  imports: [
    ColumnChartComponent,
    PieChartComponent,
    LineChartComponent,
    BallsChartComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  foods: Food[] = [
    { image: 'salad.png', name: 'Fresh Salad Bowl', price: 45000 },
    { image: 'noodles.jpg', name: 'Chicken Noodles', price: 75000 },
    { image: 'fruits.jpg', name: 'Smoothie Fruits', price: 45000 },
    { image: 'wings.jpg', name: 'Hot Chicken Wings', price: 45000 },
  ];
}
