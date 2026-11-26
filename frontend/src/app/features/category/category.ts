
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, ProductService } from '../products/product.service';


@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class Category {

  categoryName = '';
  categoryProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {
    this.route.paramMap.subscribe(params => {

      this.categoryName = params.get('name') || '';

      this.categoryProducts =
        this.productService.getProducts().filter(product =>
          product.category.toLowerCase() ===
          this.categoryName.toLowerCase()
        );

    });
  }

  viewDetails(id: number) {
    this.router.navigate(['/product', id]);
  }
}
