import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product: any = null;

  products = [
    {
      id: 1,
      name: 'MacBook Pro',
      price: 750,
      category: 'Laptops',
      image: '/assets/Mack.jpg',
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: 'iPad Pro',
      price: 450,
      category: 'Tablets',
      image: '/assets/ipad.jpg',
      isAvailable: true,
      discount: 15
    },
    {
      id: 3,
      name: 'iPad Air',
      price: 350,
      category: 'Tablets',
      image: '/assets/ipad1.jpg',
      isAvailable: false,
      discount: 0
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = this.products.find(p => p.id === id);

  }

}