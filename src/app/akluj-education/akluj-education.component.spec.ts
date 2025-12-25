import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AklujEducationComponent } from './akluj-education.component';

describe('AklujEducationComponent', () => {
  let component: AklujEducationComponent;
  let fixture: ComponentFixture<AklujEducationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AklujEducationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AklujEducationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
