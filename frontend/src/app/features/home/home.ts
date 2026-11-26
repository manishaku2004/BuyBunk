
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../products/product-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  searchText = '';

  constructor(private router: Router) {}

  searchProducts() {
    if (this.searchText.trim()) {
      this.router.navigate(['/search'], {
        queryParams: { q: this.searchText }
      });
    }
  }

  openCategory(name: string) {
    this.router.navigate(['/category', name.toLowerCase()]);
  }

  categories = [
    { name: 'Books', icon: '📚' },
    { name: 'Electronics', icon: '💻' },
    { name: 'Furniture', icon: '🪑' },
    { name: 'Clothing', icon: '👕' },
    { name: 'Sports', icon: '⚽' },
    { name: 'Others', icon: '📦' }
  ];

  products = [
    {
      name: 'Engineering Books',
      price: 450,
      condition: 'Good',
      category: 'Books',
      image: 'https://placehold.co/400x300?text=Books'
    },
    {
      name: 'Laptop',
      price: 25000,
      condition: 'Like New',
      category: 'Electronics',
      image: 'https://placehold.co/400x300?text=Laptop'
    },
    {
      name: 'Study Table',
      price: 1200,
      condition: 'Good',
      category: 'Furniture',
      image: 'https://placehold.co/400x300?text=Table'
    },
    {
      name: 'College Bag',
      price: 500,
      condition: 'Used',
      category: 'Others',
      image: 'https://placehold.co/400x300?text=Bag'
    }
  ];
}
