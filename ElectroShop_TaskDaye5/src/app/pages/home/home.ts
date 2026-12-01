import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  private productService = inject(ProductService);

  products = this.productService.getProducts();

  totalProducts = 0;

  availableProducts = 0;

  ngOnInit(): void {

    this.productService.getProductCount().subscribe(data => {

      this.totalProducts = data.total;

      this.availableProducts = data.available;

    });

  }

}