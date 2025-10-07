import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-bmn-layout',
  standalone: false,
  templateUrl: './bmn-layout.html',
  // styleUrl: './bmn-layout.scss',
  // host: {ngSkipHydration: 'true'},

})
export class BmnLayout implements OnInit{

  ngOnInit(): void {
    console.log('jalan')
    // window.location.reload()
  }
}
