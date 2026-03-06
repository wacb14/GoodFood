import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColumnChartComponent } from '../../components/column-chart/column-chart.component';
import { PieChartComponent } from '../../components/pie-chart/pie-chart.component';
import { LineChartComponent } from '../../components/line-chart/line-chart.component';
import { BallsChartComponent } from '../../components/balls-chart/balls-chart.component';
import { ModalComponent } from '../../components/modal/modal.component';
import { ModalService } from '../../services/modal.service';

interface Food {
  image?: string;
  name: string;
  price?: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    ColumnChartComponent,
    PieChartComponent,
    LineChartComponent,
    BallsChartComponent,
    ModalComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  private modalService = inject(ModalService);
  
  foods: Food[] = [
    { image: 'salad.png', name: 'Fresh Salad Bowl', price: 45000 },
    { image: 'noodles.jpg', name: 'Chicken Noodles', price: 75000 },
    { image: 'fruits.jpg', name: 'Smoothie Fruits', price: 45000 },
    { image: 'wings.jpg', name: 'Hot Chicken Wings', price: 45000 },
  ];

  // Chart options for Revenue (Column Chart)
  revenueChartOptions: any = {
    series: [
      {
        name: 'Last 6 days',
        data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 63, 67, 66],
      },
      {
        name: 'Last weeks',
        data: [76, 85, 101, 98, 87, 105, 91, 114, 94, 69, 65, 60],
      },
    ],
    chart: {
      type: 'bar',
      height: 350,
      toolbar: {
        show: true,
      },
      fontFamily: 'Poppins, sans-serif',
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '35%',
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    xaxis: {
      categories: [
        '01',
        '02',
        '03',
        '04',
        '05',
        '06',
        '07',
        '08',
        '09',
        '10',
        '11',
        '12',
      ],
    },
    yaxis: {
      show: true,
    },
    fill: {
      opacity: 1,
      colors: ['#5A6ACF', '#E6E8EC'],
    },
    tooltip: {
      y: {
        formatter: (val: number) => val + ' sales',
      },
    },
  };

  // Chart options for Order Time (Pie Chart)
  orderTimeChartOptions: any = {
    series: [4000, 3200, 2800],
    chart: {
      type: 'donut',
      fontFamily: 'Poppins, sans-serif',
      height: 350,
    },
    labels: ['Afternoon', 'Evening', 'Morning'],
    fill: {
      colors: ['#5A6ACF', '#8593ED', '#C7CEFF'],
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: 'bottom',
      labels: {
        colors: '#121212',
      },
      itemMargin: {
        horizontal: 30,
      },
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    tooltip: {
      fillSeriesColor: false,
      theme: 'dark',
      y: {
        title: {
          formatter: (seriesName: string) => seriesName + ':',
        },
        formatter: (val: number) => val + ' orders',
      },
    },
  };

  // Chart options for Order (Line Chart)
  orderLineChartOptions: any = {
    series: [
      {
        name: 'Last 6 days',
        data: [35, 32, 38, 24, 23, 26, 21, 20],
      },
      {
        name: 'Last Week',
        data: [25, 21, 32, 22, 33, 28, 29, 37],
      },
    ],
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: true,
      },
      fontFamily: 'Poppins, sans-serif',
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 3,
      curve: 'straight',
      dashArray: [0, 0],
    },
    fill: {
      opacity: 1,
      colors: ['#5A6ACF', '#E6E8EC'],
    },
    legend: {
      tooltipHoverFormatter: function (val: string, opts: any) {
        return (
          val +
          ' - <strong>' +
          opts.w.globals.series[opts.seriesIndex][opts.dataPointIndex] +
          '</strong>'
        );
      },
      position: 'bottom',
      horizontalAlign: 'left',
      labels: {
        colors: '#121212',
      },
      itemMargin: {
        horizontal: 20,
      },
    },
    markers: {
      size: 0,
      hover: {
        sizeOffset: 6,
      },
    },
    xaxis: {
      labels: {
        show: true,
        style: {
          colors: '#9CA3AF',
          fontSize: '12px',
          fontFamily: 'Poppins, sans-serif',
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        show: true,
        style: {
          colors: '#9CA3AF',
          fontSize: '12px',
          fontFamily: 'Poppins, sans-serif',
        },
      },
    },
    grid: {
      borderColor: '#E5E7EB',
      strokeDashArray: 3,
    },
  };

  isModalOpen$ = this.modalService.isModalOpen$;
  chartOptions$ = this.modalService.chartOptions$;
  modalTitle$ = this.modalService.modalTitle$;

  openRevenueModal() {
    this.modalService.openModal(
      this.revenueChartOptions,
      'Revenue Report'
    );
  }

  openOrderTimeModal() {
    this.modalService.openModal(
      this.orderTimeChartOptions,
      'Order Time Report'
    );
  }

  openYourRatingModal() {
    this.modalService.openModal(null, 'Your Rating');
  }

  openOrderModal() {
    this.modalService.openModal(
      this.orderLineChartOptions,
      'Order Report'
    );
  }

  closeModal() {
    this.modalService.closeModal();
  }
}
