import { Component ,inject,OnInit} from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  products: Product[] = [];
  editingProductId: number | null = null;
  editProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0
  };

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
  }

  startUpdate(product: Product): void {
    this.editingProductId = product.id;
    this.editProduct = { ...product };
  }

  saveUpdate(): void {
    if (!this.editProduct.name.trim() || this.editProduct.price <= 0 || this.editProduct.discount < 0) {
      alert('Please enter a product name and valid numbers.');
      return;
    }

    this.productService.updateProduct(this.editProduct.id, {
      ...this.editProduct,
      name: this.editProduct.name.trim()
    });
    this.cancelUpdate();
  }

  cancelUpdate(): void {
    this.editingProductId = null;
  }























  
}
