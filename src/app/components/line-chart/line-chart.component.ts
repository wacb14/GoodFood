import { Component, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexMarkers,
  ApexYAxis,
  ApexGrid,
  ApexTitleSubtitle,
  ApexLegend,
  NgApexchartsModule,
  ApexFill,
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  tooltip: any;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  legend: ApexLegend;
  title: ApexTitleSubtitle;
  fill: ApexFill;
};

@Component({
  selector: 'app-line-chart',
  imports: [NgApexchartsModule],
  templateUrl: './line-chart.component.html',
  styleUrl: './line-chart.component.css',
})
export class LineChartComponent {
  @ViewChild('chart') chart: ChartComponent = null!;
  public chartOptions: Partial<ChartOptions>;

  constructor() {
    this.chartOptions = {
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
        height: 200,
        type: 'line',
        toolbar: {
          show: false,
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
        tooltipHoverFormatter: function (val, opts) {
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
          trim: false,
        },
        categories: ['01', '02', '03', '04', '05', '06', '07', '08'],
      },
      yaxis: {
        show: false,
      },
      tooltip: {
        y: [
          {
            title: {
              formatter: function (val: any) {
                return val + ' (mins)';
              },
            },
          },
          {
            title: {
              formatter: function (val: any) {
                return val + ' per session';
              },
            },
          },
          {
            title: {
              formatter: function (val: any) {
                return val;
              },
            },
          },
        ],
      },
      grid: {
        borderColor: '#f1f1f1',
        strokeDashArray: 5,
        yaxis: {
          lines: {
            show: true,
          },
        },
      },
    };
  }
}
