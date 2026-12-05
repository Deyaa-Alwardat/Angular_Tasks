
import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {

  productService = inject(ProductService);

  categories: string[] = [
    'Laptops',
    'Smartphones',
    'Accessories',
    'Gaming',
   
  ];

  selectedCategory: string = '';

  products: Product[] = [];

  selectCategory(category: string): void {
    this.selectedCategory = category;

    this.products = this.productService.getProductsByCategory(category);
  }
}
