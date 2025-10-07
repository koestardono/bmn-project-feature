import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BmnDaftarBarang } from './bmn-daftar-barang';

describe('BmnDaftarBarang', () => {
  let component: BmnDaftarBarang;
  let fixture: ComponentFixture<BmnDaftarBarang>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BmnDaftarBarang]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BmnDaftarBarang);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
