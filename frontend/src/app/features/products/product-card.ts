
import { Component } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {

  product = {
    id: 1,
    name: 'Engineering Books',
    category: 'Books',
    price: 450,
    condition: 'Good',
    seller: 'Rahul Kumar',
    college: 'LNJPIT Chapra',
    image: 'https://placehold.co/400x300?text=Engineering+Books',
    status: 'APPROVED'
  };

  viewDetails() {
    console.log('Product Details:', this.product);
  }

}
