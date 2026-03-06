import { Component, ViewChild } from '@angular/core';
import {
  ApexDataLabels,
  ApexFill,
  ApexLegend,
  ApexStroke,
  ApexTooltip,
  ChartComponent,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { ApexNonAxisChartSeries, ApexChart } from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: any;
  fill: ApexFill;
  legend: ApexLegend;
  dataLabels: ApexDataLabels;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
};

@Component({
  selector: 'app-pie-chart',
  imports: [NgApexchartsModule],
  templateUrl: './pie-chart.component.html',
  styleUrl: './pie-chart.component.css',
})
export class PieChartComponent {
  @ViewChild('chart') chart: ChartComponent = null!;
  public chartOptions: Partial<ChartOptions>;

  constructor() {
    this.chartOptions = {
      series: [4000, 3200, 2800],
      chart: {
        type: 'donut',
        fontFamily: 'Poppins, sans-serif',
        height: '300',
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
        formatter: (seriesName, opts) => {
          const total = opts.w.globals.seriesTotals.reduce(
            (a: any, b: any) => a + b,
            0,
          );
          const value = opts.w.globals.series[opts.seriesIndex];
          const percentage = ((value / total) * 100).toFixed();

          return `${seriesName} ${percentage}%`;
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
            formatter: (seriesName) => seriesName + ':',
          },
          formatter: (val) => val + ' orders',
        },
      },
    };
  }
}
