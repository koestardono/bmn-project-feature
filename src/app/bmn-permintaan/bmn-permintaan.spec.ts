import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BmnPermintaan } from './bmn-permintaan';

describe('BmnPermintaan', () => {
  let component: BmnPermintaan;
  let fixture: ComponentFixture<BmnPermintaan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BmnPermintaan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BmnPermintaan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
