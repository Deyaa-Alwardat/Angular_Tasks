import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
    providedIn:'root'
})
export class ProductService {
   
products: Product[] = [
  // Laptops
  {
    id: 1,
    name: 'MacBook Pro M4',
    description: 'Apple laptop with M4 chip and 16GB RAM',
    price: 1500,
    category: 'Laptops',
    image: 'assets/macbook.jpg',
    isAvailable: true,
    discount: 0.10
  },
  {
    id: 2,
    name: 'Dell XPS 15',
    description: 'Powerful laptop with Intel Core i7 processor',
    price: 1300,
    category: 'Laptops',
    image: 'assets/dell.jpg',
    isAvailable: true,
    discount: 0.15
  },
  {
    id: 3,
    name: 'HP Pavilion',
    description: 'Laptop suitable for everyday work and study',
    price: 850,
    category: 'Laptops',
    image: 'assets/hp.jpg',
    isAvailable: false,
    discount: 0
  },

  // Smartphones
  {
    id: 4,
    name: 'iPhone 16 Pro',
    description: 'Apple smartphone with advanced camera system',
    price: 1100,
    category: 'Smartphones',
    image: 'assets/iphone.jpg',
    isAvailable: true,
    discount: 0.10
  },
  {
    id: 5,
    name: 'Samsung Galaxy S25',
    description: 'Samsung smartphone with AMOLED display',
    price: 950,
    category: 'Smartphones',
    image: 'assets/samsung.jpg',
    isAvailable: true,
    discount: 0.20
  },
  {
    id: 6,
    name: 'Google Pixel 9',
    description: 'Google smartphone with excellent photography',
    price: 800,
    category: 'Smartphones',
    image: 'assets/pixel.jpg',
    isAvailable: false,
    discount: 0.05
  },

  // Accessories
  {
    id: 7,
    name: 'Wireless Headphones',
    description: 'Noise cancelling wireless headphones',
    price: 150,
    category: 'Accessories',
    image: 'assets/headphones.jpg',
    isAvailable: true,
    discount: 0.15
  },
  {
    id: 8,
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard for comfortable typing',
    price: 90,
    category: 'Accessories',
    image: 'assets/keyboard.jpg',
    isAvailable: true,
    discount: 0
  },

  // Gaming
  {
    id: 9,
    name: 'PlayStation 5',
    description: 'Sony gaming console with 4K gaming support',
    price: 500,
    category: 'Gaming',
    image: 'assets/ps5.jpg',
    isAvailable: true,
    discount: 0.10
  },
  {
    id: 10,
    name: 'Xbox Series X',
    description: 'Microsoft gaming console with powerful performance',
    price: 480,
    category: 'Gaming',
    image: 'assets/xbox.jpg',
    isAvailable: false,
    discount: 0
  },
  {
    id: 11,
    name: 'Xbox Series y66',
    description: 'Microsoft gaming console with powerful performance',
    price: 400,
    category: 'Gaming',
    image: 'assets/xbox.jpg',
    isAvailable: false,
    discount: 9
  },
  {
    id: 12,
    name: 'Xbox Series dd',
    description: 'Microsoft gaming console with powerful performance',
    price: 2900,
    category: 'Gaming',
    image: 'assets/xbox.jpg',
    isAvailable: false,
    discount: 12
  },

]; 
  getProducts(): Product[] {
    return this.products;
  }
 getProductById(id: number): Product | undefined {
  return this.products.find(product => product.id === id);
}
getProductsByCategory(category: string): Product[] {
    return this.products.filter(product => product.category.toLowerCase() === category.toLowerCase());
}
getAvailableProducts(): Product[] {
    return this.products.filter(product => product.isAvailable);
}
getAvailableProductsCount(): number {
  return this.getAvailableProducts().length;
}
getDiscountedProducts(): Product[] {
  return this.products.filter(product => product.discount > 0);
}
getDiscountedProductsCount(): number {
  return this.getDiscountedProducts().length;
}

}