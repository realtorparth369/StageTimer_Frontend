import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTimezoneTimerComponent } from './dynamic-timezone-timer.component';

describe('DynamicTimezoneTimerComponent', () => {
  let component: DynamicTimezoneTimerComponent;
  let fixture: ComponentFixture<DynamicTimezoneTimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicTimezoneTimerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTimezoneTimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
