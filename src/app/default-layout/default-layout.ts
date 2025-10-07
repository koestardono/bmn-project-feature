import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-default-layout',
  standalone: false,
  templateUrl: './default-layout.html',
  // host: {ngSkipHydration: 'true'},
  // styleUrl: './default-layout.scss'
  // template:`
  //   <div ngSkipHydration></div>
  // `
})
export class DefaultLayout {

constructor(
  private router: Router
) {

}

routeBMN() {
  console.log('this run')
this.router.navigate(['app-bmn-layout']);
}
}
