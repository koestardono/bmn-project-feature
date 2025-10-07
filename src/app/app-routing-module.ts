import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DefaultLayout } from './default-layout/default-layout';
import { BmnLayout } from './bmn-layout/bmn-layout';
import { BmnDaftarBarang } from './bmn-daftar-barang/bmn-daftar-barang';
import { HomeComponent } from './home-component/home-component';

const routes: Routes = [
  {
    path: "",
    component: DefaultLayout,
    data: {
      title: 'Home'
    },
    children: [
    {
      path: "",
      component: HomeComponent,
      data: {
        title: 'BMN Layout'
      },
    },
     {
      path: "app-bmn-daftar-barang",
      component: BmnDaftarBarang,
      data: {
        title: 'BMN Layout'
      },
    }
    // ]
    //  children: [
    //   {
    //     path: "dashboard",
    //     loadChildren: () =>
    //       import("./default-layout/default-layout").then(
    //         (m) => m.DashboardComponentModule
    //       ),
    //   },
    ]
  },
  // {
  //   path: "app-bmn-layout",
  //   component: BmnLayout,
  //   data: {
  //     title: 'BMN Layout'
  //   },
  // },
  // {
  //   path: "app-bmn-daftar-barang",
  //   component: BmnDaftarBarang,
  //   data: {
  //     title: 'BMN Layout'
  //   },
  // }
];

@NgModule({
  // imports: [RouterModule.forRoot(routes, { useHash: true })],
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
