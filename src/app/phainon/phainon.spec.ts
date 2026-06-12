import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phainon } from './phainon';

describe('Phainon', () => {
  let component: Phainon;
  let fixture: ComponentFixture<Phainon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phainon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phainon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
