
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sell',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sell.html',
  styleUrl: './sell.css'
})
export class Sell {

  product = {
    name: '',
    description: '',
    category: '',
    price: 0,
    condition: '',
    image: ''
  };

  successMessage = '';

  addProduct() {

    if (
      !this.product.name ||
      !this.product.description ||
      !this.product.category ||
      !this.product.price ||
      !this.product.condition
    ) {
      alert('Please fill all required fields');
      return;
    }

    const newProduct = {
      id: Date.now(),
      ...this.product,
      sellerId: 'current-user',
      listingType: 'SALE',
      status: 'PENDING',
      createdAt: new Date()
    };

    // Get existing products
    const products = JSON.parse(
      localStorage.getItem('buybunk_products') || '[]'
    );

    // Add new product
    products.push(newProduct);

    // Save products
    localStorage.setItem(
      'buybunk_products',
      JSON.stringify(products)
    );

    this.successMessage =
      'Product submitted successfully! Waiting for Admin approval.';

    // Reset form
    this.product = {
      name: '',
      description: '',
      category: '',
      price: 0,
      condition: '',
      image: ''
    };
  }
}
