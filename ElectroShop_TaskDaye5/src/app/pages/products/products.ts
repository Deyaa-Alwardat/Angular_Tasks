import { Component ,inject,OnInit} from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  private productService = inject(ProductService);
 products: Product[] = [];
 ngOnInit(): void {

  this.productService.getProductsObservable().subscribe(data => {

    this.products = data;

  });

}

deleteProduct(id: number): void {
  this.productService.deleteProduct(id);
}























  
  // products = [
    // {
    //   id: 1,
    //   name: 'MacBook Pro',
    //   price: 750,
    //   category: 'Laptops',
    //   image: '/assets/Mack.jpg',
    //   isAvailable: true,
    //   discount: 10
    // },
    // {
    //   id: 2,
    //   name: 'iPad Pro',
    //   price: 450,
    //   category: 'Tablets',
    //   image: '/assets/ipad.jpg',
    //   isAvailable: true,
    //   discount: 15
    // },
    // {
    //   id: 3,
    //   name: 'iPad Air',
    //   price: 350,
    //   category: 'Tablets',
    //   image: '/assets/ipad1.jpg',
    //   isAvailable: false,
    //   discount: 0
    // }
  // ];
  




}
