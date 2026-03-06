import { Component, ViewChild } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexLegend,
  ApexStroke,
  ApexXAxis,
  ApexFill,
  ApexTooltip,
  NgApexchartsModule,
  ApexGrid,
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  fill: ApexFill;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  legend: ApexLegend;
  grid: ApexGrid;
};

@Component({
  selector: 'app-column-chart',
  imports: [NgApexchartsModule],
  templateUrl: './column-chart.component.html',
  styleUrl: './column-chart.component.css',
})
export class ColumnChartComponent {
  @ViewChild('chart') chart: ChartComponent = null!;
  public chartOptions: Partial<ChartOptions>;

  constructor() {
    this.chartOptions = {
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
        height: 250,
        toolbar: {
          show: false,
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
        show: false,
      },
      fill: {
        opacity: 1,
        colors: ['#5A6ACF', '#E6E8EC'],
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return '$ ' + val + ' thousands';
          },
        },
      },
      legend: {
        position: 'bottom',
        horizontalAlign: 'left',
        markers: {
          shape: 'circle',
        },
        labels: {
          colors: '#121212',
        },
        itemMargin: {
          horizontal: 20,
        },
      },
      grid: {
        borderColor: '#f1f1f1',
        strokeDashArray: 5,
      },
    };
  }
}
