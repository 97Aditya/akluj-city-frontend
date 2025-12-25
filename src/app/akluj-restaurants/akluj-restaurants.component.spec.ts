import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AklujRestaurantsComponent } from './akluj-restaurants.component';

describe('AklujRestaurantsComponent', () => {
  let component: AklujRestaurantsComponent;
  let fixture: ComponentFixture<AklujRestaurantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AklujRestaurantsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AklujRestaurantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
