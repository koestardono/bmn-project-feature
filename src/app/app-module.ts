import { NgModule, NO_ERRORS_SCHEMA, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderLayout } from './header-layout/header-layout';
import { DefaultLayout } from './default-layout/default-layout';
import { BmnLayout } from './bmn-layout/bmn-layout';
import { provideRouter, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { BmnPeminjaman } from './bmn-peminjaman/bmn-peminjaman';
import { BmnPermintaan } from './bmn-permintaan/bmn-permintaan';
import { BmnDaftarBarang } from './bmn-daftar-barang/bmn-daftar-barang';
import { NavbarComponent } from './navbar-component/navbar-component';
import { FooterComponent } from './footer-component/footer-component';
import { BodyComponent } from './body-component/body-component';
import { HomeComponent } from './home-component/home-component';
import { ApiComponentService } from './service/api.service.component';
import { CommonModule } from '@angular/common';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';

const APP_CONTAINERS = [
  DefaultLayout
]

@NgModule({
  declarations: [
    App,
    HeaderLayout,
    DefaultLayout,
    BmnLayout,
    BmnPeminjaman,
    BmnPermintaan,
    BmnDaftarBarang,
    NavbarComponent,
    FooterComponent,
    BodyComponent,
    HomeComponent,
    //  ...APP_CONTAINERS,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterLink,
    RouterOutlet,
    CommonModule,
    HttpClientModule
  ],
  schemas: [NO_ERRORS_SCHEMA],
  providers: [
    ApiComponentService,
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay(),),
    provideHttpClient(withFetch()) 
  ],
  bootstrap: [App]
})
export class AppModule { }
