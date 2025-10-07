import { Component } from '@angular/core';

@Component({
  selector: 'app-bmn-daftar-barang',
  standalone: false,
  templateUrl: './bmn-daftar-barang.html',
  styleUrl: './bmn-daftar-barang.scss',
  // host: {ngSkipHydration: 'true'},
})
export class BmnDaftarBarang {

  addBarang() {
    console.log('jalan add guys')
  }
}
