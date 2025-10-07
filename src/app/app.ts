import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  // templateUrl: './app.html',
  template: '<router-outlet></router-outlet>',
  standalone: false,
  styleUrl: './app.scss',
  // template:`
  //   <div ngSkipHydration></div>
  // `
})
export class App {
  protected readonly title = signal('bmn-project');
}
