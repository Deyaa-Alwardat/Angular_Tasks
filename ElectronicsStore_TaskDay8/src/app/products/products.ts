
import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../services/product';
import { CartService } from '../services/cart';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {

  private electronicsCategorySlugs = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  private productService = inject(ProductService);
  private cartService = inject(CartService);
  addToCart(product: any): void {
  this.cartService.addToCart(product);
  alert('Product added to cart!');
}

  products = signal<any[]>([]);
  categories = signal<any[]>([]);

  ngOnInit(): void {
    this.getAllProducts();

    // Get all categories
    this.productService.getCategories().subscribe({
      next: (response: any[]) => {
        const electronicsCategories = response.filter(category =>
          this.electronicsCategorySlugs.includes(category.slug)
        );

        this.categories.set(electronicsCategories);
      },
      error: (error) => {
        console.log(error);
      }
    });
    

  }

getProductsByCategory(category: string): void {
  this.productService.getProductsByCategory(category).subscribe({
    next: (response: any) => {
      this.products.set(response.products);
    },
    error: (error) => {
      console.log(error);
    }
  });
}

getAllProducts(): void {
  this.productService.getElectronicsProducts().subscribe({
    next: (products: any[]) => {
      this.products.set(products);
    },
    error: (error) => {
      console.log(error);
    }
  });
}

}
