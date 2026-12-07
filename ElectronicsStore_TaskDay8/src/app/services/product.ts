
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);
  private apiUrl = 'https://dummyjson.com/products';

  // Get all products
  getAllProducts(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Get all categories
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/categories`);
  }

  // Get products by category
  getProductsByCategory(category: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/category/${category}`);
  }

  // Get products from the electronics categories used in this project
  getElectronicsProducts(): Observable<any[]> {
    const categories = ['laptops', 'smartphones', 'tablets', 'mobile-accessories'];

    const requests = categories.map(category =>
      this.getProductsByCategory(category)
    );

    return forkJoin(requests).pipe(
      map((responses: any[]) =>
        responses.flatMap(response => response.products)
      )
    );
  }

  // Get one product by ID
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Update a product with PUT
  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  // Delete a product
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Send the order to DummyJSON
  addOrder(order: any): Observable<any> {
    return this.http.post('https://dummyjson.com/carts/add', order);
  }
  

}
