
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems = signal<any[]>([]);
  lastOrder = signal<any>(null);

  addToCart(product: any): void {

    const items = this.cartItems();

    const existingProduct = items.find(
      item => item.id === product.id
    );

    if (existingProduct) {

      this.cartItems.update(items =>
        items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      this.cartItems.update(items => [
        ...items,
        { ...product, quantity: 1 }
      ]);

    }
  }

  increaseQuantity(id: number): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decreaseQuantity(id: number): void {
    this.cartItems.update(items =>
      items
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  removeFromCart(id: number): void {
    this.cartItems.update(items =>
      items.filter(item => item.id !== id)
    );
  }

  getTotal(): number {
    return this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  saveOrder(customer: any, response: any, items: any[], total: number): void {
    this.lastOrder.set({ customer, response, items, total });
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
