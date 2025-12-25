import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AklujAboutComponent } from './akluj-about.component';

describe('AklujAboutComponent', () => {
  let component: AklujAboutComponent;
  let fixture: ComponentFixture<AklujAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AklujAboutComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AklujAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
