import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicSimpleTimerComponent } from './dynamic-simple-timer.component';

describe('DynamicSimpleTimerComponent', () => {
  let component: DynamicSimpleTimerComponent;
  let fixture: ComponentFixture<DynamicSimpleTimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicSimpleTimerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicSimpleTimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
