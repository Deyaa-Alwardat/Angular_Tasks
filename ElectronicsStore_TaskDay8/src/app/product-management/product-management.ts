import { Component, inject, OnInit, signal } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Product } from '../models/product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagement implements OnInit {

  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  editingProduct = signal<Product | null>(null);
  loading = signal(false);
  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getElectronicsProducts().subscribe({
      next: products => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not load products. Please try again.');
        this.loading.set(false);
      }
    });
  }

  editProduct(id: number): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.loading.set(true);

    this.productService.getProductById(id).subscribe({
      next: product => {
        this.editingProduct.set({ ...product });
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not load this product. Please try again.');
        this.loading.set(false);
      }
    });
  }

  updateProduct(form: NgForm): void {
    const product = this.editingProduct();

    if (!product || form.invalid) {
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');

    this.productService.updateProduct(product.id, { ...product }).subscribe({
      next: response => {
        const updatedProduct = { ...product, ...response };
        this.products.update(products => products.map(item =>
          item.id === updatedProduct.id ? updatedProduct : item
        ));
        this.editingProduct.set(null);
        this.successMessage.set('Product updated successfully.');
        this.saving.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not update the product. Please try again.');
        this.saving.set(false);
      }
    });
  }

  deleteProduct(product: Product): void {
    const confirmed = confirm(`Delete "${product.title}"?`);

    if (!confirmed) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.products.update(products =>
          products.filter(item => item.id !== product.id)
        );
        this.successMessage.set('Product deleted successfully.');
      },
      error: () => {
        this.errorMessage.set('Could not delete the product. Please try again.');
      }
    });
  }

  cancelEdit(): void {
    this.editingProduct.set(null);
    this.errorMessage.set('');
  }
}
