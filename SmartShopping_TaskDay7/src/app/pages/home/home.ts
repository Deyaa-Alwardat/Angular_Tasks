import { Component,inject} from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';


@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
productService = inject(ProductService);
products: Product[] = this.productService.getProducts();

availableProductsCount: number = this.productService.getAvailableProductsCount();
discountedProductsCount: number = this.productService.getDiscountedProductsCount();

}
