import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private chartOptionsSubject = new BehaviorSubject<any>(null);
  private isModalOpenSubject = new BehaviorSubject<boolean>(false);
  private modalTitleSubject = new BehaviorSubject<string>('');

  chartOptions$ = this.chartOptionsSubject.asObservable();
  isModalOpen$ = this.isModalOpenSubject.asObservable();
  modalTitle$ = this.modalTitleSubject.asObservable();

  openModal(chartOptions: any, title: string = '') {
    this.isModalOpenSubject.next(true);
    this.chartOptionsSubject.next(chartOptions);
    this.modalTitleSubject.next(title);
  }

  closeModal() {
    this.isModalOpenSubject.next(false);
    this.chartOptionsSubject.next(null);
    this.modalTitleSubject.next('');
  }
}
