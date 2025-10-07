import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BmnPeminjaman } from './bmn-peminjaman';

describe('BmnPeminjaman', () => {
  let component: BmnPeminjaman;
  let fixture: ComponentFixture<BmnPeminjaman>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BmnPeminjaman]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BmnPeminjaman);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
