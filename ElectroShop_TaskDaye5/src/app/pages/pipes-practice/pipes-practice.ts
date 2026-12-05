import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes-practice',
  standalone: false,
  templateUrl: './pipes-practice.html',
  styleUrl: './pipes-practice.css'
})
export class PipesPractice {
  productName = 'macbook pro';
  category = 'LAPTOPS';
  message = 'welcome to angular pipes';
  price = 1200;
  rating = 4.5678;
  discount = 0.15;
  products = ['MacBook Pro', 'iPad Pro', 'iPhone 16', 'Apple Watch', 'AirPods Pro'];
}
