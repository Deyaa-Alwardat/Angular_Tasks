import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  private cartService = inject(CartService);

  cartItems = this.cartService.cartItems;

  increaseQuantity(id: number): void {
    this.cartService.increaseQuantity(id);
  }

  decreaseQuantity(id: number): void {
    this.cartService.decreaseQuantity(id);
  }

  removeFromCart(id: number): void {
    this.cartService.removeFromCart(id);
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }
}
