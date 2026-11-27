import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatetimeToDurationComponent } from './datetime-to-duration.component';

describe('DatetimeToDurationComponent', () => {
  let component: DatetimeToDurationComponent;
  let fixture: ComponentFixture<DatetimeToDurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DatetimeToDurationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DatetimeToDurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
