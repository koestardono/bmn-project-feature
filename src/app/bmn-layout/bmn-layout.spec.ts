import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BmnLayout } from './bmn-layout';

describe('BmnLayout', () => {
  let component: BmnLayout;
  let fixture: ComponentFixture<BmnLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BmnLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BmnLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
