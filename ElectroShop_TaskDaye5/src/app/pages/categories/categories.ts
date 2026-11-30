import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories   implements OnInit{
   categories:string[]=[];
   isLoading: boolean = true;
   ngOnInit(): void {
     this.categories = [
       'Laptops',
       'Tablets',
       'Smartphones',
       'Accessories'
     ];
     this.isLoading = false;
   }
}
