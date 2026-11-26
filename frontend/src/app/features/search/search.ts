
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { products } from '../products/product-data';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {

  searchText = '';
  searchResults = products;

  constructor(private route: ActivatedRoute) {
    this.route.queryParamMap.subscribe(params => {
      this.searchText = params.get('q') || '';

      this.searchResults = products.filter(product =>
        product.name.toLowerCase().includes(
          this.searchText.toLowerCase()
        )
      );
    });
  }
}
