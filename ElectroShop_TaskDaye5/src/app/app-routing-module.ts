import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { NotFound } from './pages/not-found/not-found';
const routes: Routes = [
  { path: '', component: Home },

  { path: 'home', component: Home },

  { path: 'products', component: Products },

  { path: 'categories', component: Categories },

  { path: 'products/:id', component: ProductDetails },

  { path: '**', component: NotFound }



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
