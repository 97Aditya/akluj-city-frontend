import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AklujTouristsComponent } from './akluj-tourists.component';

describe('AklujTouristsComponent', () => {
  let component: AklujTouristsComponent;
  let fixture: ComponentFixture<AklujTouristsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AklujTouristsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AklujTouristsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
