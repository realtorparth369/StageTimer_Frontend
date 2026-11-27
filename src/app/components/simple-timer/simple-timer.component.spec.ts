import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleTimerComponent } from './simple-timer.component';

describe('SimpleTimerComponent', () => {
  let component: SimpleTimerComponent;
  let fixture: ComponentFixture<SimpleTimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SimpleTimerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SimpleTimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
