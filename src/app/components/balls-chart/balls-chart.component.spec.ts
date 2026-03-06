import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BallsChartComponent } from './balls-chart.component';

describe('BallsChartComponent', () => {
  let component: BallsChartComponent;
  let fixture: ComponentFixture<BallsChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BallsChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BallsChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
