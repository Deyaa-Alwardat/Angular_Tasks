
import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers implements OnInit {

  private productService = inject(ProductService);

  products = signal<any[]>([]);

  ngOnInit(): void {
    this.productService.getElectronicsProducts().subscribe({
      next: (products: any[]) => {
        const discountedProducts = products.filter(
          (product: any) => product.discountPercentage > 0
        );

        this.products.set(discountedProducts);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}
