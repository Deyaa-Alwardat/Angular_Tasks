import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { NotFound } from './pages/not-found/not-found';
import { AddProduct } from './pages/add-product/add-product';
import { FormsModule } from '@angular/forms';
import { PipesPractice } from './pages/pipes-practice/pipes-practice';
import { CommonModule } from '@angular/common';
@NgModule({
  declarations: [
    App,
    Home,
    Products,
    Categories,
    ProductDetails,
    NotFound,
    AddProduct,
    PipesPractice
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, CommonModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
