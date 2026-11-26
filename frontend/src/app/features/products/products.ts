
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { products } from './product-data';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section">
      <h2>Explore All Products</h2>
      <p class="subtitle">Find everything available on your campus</p>

      <div class="product-grid">
        @for (product of allProducts; track product.id) {
          <div class="product-card">
            <img [src]="product.image" [alt]="product.name">
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="condition">{{ product.condition }}</p>
              <p class="price">₹{{ product.price }}</p>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    :host { display:block; min-height:100vh; background:#10101a; color:white; }
    .section { padding:55px 8%; }
    .subtitle { color:#aaa; }
    .product-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
    .product-card { background:#20202e; border-radius:12px; overflow:hidden; }
    img { width:100%; height:180px; object-fit:cover; }
    .product-info { padding:15px; }
    .condition,.price { color:#b58aff; }
    @media(max-width:768px) { .product-grid { grid-template-columns:repeat(2,1fr); } }
  `]
})
export class Products {
  allProducts = products;
}
