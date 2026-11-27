import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForCheckOnlyComponent } from './for-check-only.component';

describe('ForCheckOnlyComponent', () => {
  let component: ForCheckOnlyComponent;
  let fixture: ComponentFixture<ForCheckOnlyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForCheckOnlyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ForCheckOnlyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
