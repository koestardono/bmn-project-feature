import { Component, OnInit } from '@angular/core';
import { ApiComponentService } from '../service/api.service.component';
import { BarangModel } from '../model/barang.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bmn-daftar-barang',
  standalone: false,
  templateUrl: './bmn-daftar-barang.html',
  styleUrl: './bmn-daftar-barang.scss',
  // host: {ngSkipHydration: 'true'},
})
export class BmnDaftarBarang implements OnInit{
  
  item: any[] = []
  barang: BarangModel[] = [] as BarangModel[]

  constructor(
    private apiComponentService: ApiComponentService,
    private router: Router
  ) {}

  ngOnInit(): void {

   this.getBarang()
  }

  getBarang() {
    // window.location.reload()
     console.log('run baby')
    this.apiComponentService.getItems().subscribe(
      data => {
        console.log(data)
         this.item = data
          for(let i = 0; i < this.item.length; i ++) {
            this.barang.push({id: null, kodeBarang: null, namaBarang: null, jenisBarang: null, jumlah: null})
            this.barang[i].id = this.item[i].id
            this.barang[i].jenisBarang = this.item[i].jenis_barang
            this.barang[i].jumlah = this.item[i].jumlah
            this.barang[i].kodeBarang = this.item[i].kode_barang
            this.barang[i].namaBarang = this.item[i].nama_barang
          }
          console.log('this barang tes: ', this.barang)
        
      }
    )
  }


  addBarang() {
    console.log('jalan add guys')
  }

  editBarang(id: number) {
  this.router.navigate(['permintaan-barang/daftar-barang/edit-barang', id]);
  }

  deleteBarang(id: number) {
    this.apiComponentService.deleteBarang(id).subscribe(data=> {
      alert('Barang berhasil di hapus...')
      window.location.reload()
      this.router.navigate(['permintaan-barang/daftar-barang'])
    })
  }
}
