import { Component ,inject} from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  private router = inject(Router);

  private productService = inject(ProductService);
  newProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0
  };
  addProduct(): void {

  const products = this.productService.getProducts();

  const newId = Math.max(...products.map(p => p.id)) + 1;

  this.newProduct.id = newId;

  this.productService.addproduct(this.newProduct);

  this.router.navigate(['/products']);

}
}
