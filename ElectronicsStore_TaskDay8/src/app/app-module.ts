import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { RouterModule } from '@angular/router';
import { SpecialOffers } from './special-offers/special-offers';
import { FormsModule } from '@angular/forms';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { ProductManagement } from './product-management/product-management';

@NgModule({
  declarations: [App, Products, ProductDetails, SpecialOffers, Cart, Checkout, OrderConfirmation, ProductManagement],
  imports: [BrowserModule, AppRoutingModule, RouterModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
