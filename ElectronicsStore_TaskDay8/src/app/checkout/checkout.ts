import { Component, inject, signal } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../services/cart';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  private cartService = inject(CartService);
  private productService = inject(ProductService);
  private router = inject(Router);

  cartItems = this.cartService.cartItems;
  submitting = signal(false);
  errorMessage = signal('');

  customer = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  getTotal(): number {
    return this.cartService.getTotal();
  }

  placeOrder(form: NgForm): void {
    if (!form.valid || this.cartItems().length === 0 || this.submitting()) {
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    const order = {
      userId: 1,
      products: this.cartItems().map(item => ({
        id: item.id,
        quantity: item.quantity
      }))
    };

    this.productService.addOrder(order).subscribe({
      next: (response: any) => {
        const items = this.cartItems().map(item => ({ ...item }));
        this.cartService.saveOrder(
          { ...this.customer },
          response,
          items,
          this.getTotal()
        );
        this.cartService.clearCart();
        this.submitting.set(false);
        this.router.navigate(['/order-confirmation']);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage.set('The order could not be submitted. Please try again.');
        this.submitting.set(false);
      }
    });
  }
}
