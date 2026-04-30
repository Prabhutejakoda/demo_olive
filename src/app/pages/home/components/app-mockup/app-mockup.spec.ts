import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppMockup } from './app-mockup';

describe('AppMockup', () => {
  let component: AppMockup;
  let fixture: ComponentFixture<AppMockup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppMockup],
    }).compileComponents();

    fixture = TestBed.createComponent(AppMockup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
