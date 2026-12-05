
import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css'
})
export class SpecialOffers {

  productService = inject(ProductService);

  discountedProducts: Product[] =
    this.productService.getDiscountedProducts();

}
