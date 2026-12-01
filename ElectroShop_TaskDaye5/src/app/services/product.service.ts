import { Injectable } from '@angular/core';
import{ Product } from '../models/product.model'; //interface import  
import { Observable, of } from 'rxjs';
@Injectable({
    providedIn: 'root', 
})
export class ProductService {
   Products: Product[] = [
  {
    id: 1,
    name: 'MacBook Pro',
    description: 'Apple MacBook Pro M3',
    price: 750,
    category: 'Laptops',
    image: '/assets/Mack.jpg',
    isAvailable: true,
    discount: 10
  },
  {
    id: 2,
    name: 'iPad Pro',
    description: 'Apple iPad Pro',
    price: 450,
    category: 'Tablets',
    image: '/assets/ipad.jpg',
    isAvailable: true,
    discount: 15
  },
  {
    id: 3,
    name: 'iPad Air',
    description: 'Apple iPad Air',
    price: 350,
    category: 'Tablets',
    image: '/assets/ipad1.jpg',
    isAvailable: false,
    discount: 0
  },
  {
    id: 4,
    name: 'iPhone 16 Pro',
    description: 'Apple iPhone 16 Pro 256GB',
    price: 999,
    category: 'Phones',
    image: '/assets/iphone.jpg',
    isAvailable: true,
    discount: 5
  },
  {
    id: 5,
    name: 'Samsung Galaxy S25',
    description: 'Samsung Galaxy S25 Ultra',
    price: 1100,
    category: 'Phones',
    image: '/assets/samsung.jpg',
    isAvailable: true,
    discount: 10
  },
  {
    id: 6,
    name: 'Apple Watch',
    description: 'Apple Watch Series 10',
    price: 399,
    category: 'Accessories',
    image: '/assets/watch.jpg',
    isAvailable: false,
    discount: 0
  },
  {
    id: 7,
    name: 'AirPods Pro',
    description: 'Apple AirPods Pro 2',
    price: 249,
    category: 'Accessories',
    image: '/assets/airpods.jpg',
    isAvailable: true,
    discount: 15
  },
  {
    id: 8,
    name: 'Dell XPS 15',
    description: 'Dell XPS 15 Intel Core i7',
    price: 1300,
    category: 'Laptops',
    image: '/assets/dell.jpg',
    isAvailable: true,
    discount: 8
  }
];
    getProducts(): Product[] {
        return this.Products;
    }
   getProductCount(): Observable<{ total: number; available: number }> {

  const total = this.Products.length;

  const available = this.Products.filter(product => product.isAvailable).length;

  return of({ total, available });

}
     getProductById(id:number): Product |undefined {
        return this.Products.find(product => product.id === id);
    }
    
   addproduct(product: Product): void {
        this.Products.push(product);
    }

 updateProduct(id: number, updatedProduct: Product): void {

  const index = this.Products.findIndex(product => product.id === id);

  if (index !== -1) {
    this.Products[index] = updatedProduct;
  }

}
  deleteProduct(id: number): void {

  const index = this.Products.findIndex(product => product.id === id);

  if (index !== -1) {
    this.Products.splice(index, 1);
  }

    }
    getTotalProducts(): number {
  return this.Products.length;
}

getAvailableProducts(): number {
  return this.Products.filter(product => product.isAvailable).length;
}


}  

