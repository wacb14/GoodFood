import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { NgApexchartsModule, ChartComponent } from 'ng-apexcharts';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  imports: [NgApexchartsModule, CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
})
export class ModalComponent {
  @Input() chartOptions: any = null;
  @Input() modalTitle: string = '';
  @Output() close = new EventEmitter<void>();
  @ViewChild('chart') chart: ChartComponent = null!;

  closeModal() {
    this.close.emit();
  }
}
