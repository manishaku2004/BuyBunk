
import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  condition: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private storageKey = 'buybunk_products';

  private defaultProducts: Product[] = [
    {
      id: 1,
      name: 'Engineering Books',
      description: 'Engineering study books in good condition.',
      category: 'Books',
      price: 450,
      condition: 'Good',
      image: 'https://placehold.co/400x300?text=Books'
    },
    {
      id: 2,
      name: 'Laptop',
      description: 'Laptop in excellent working condition.',
      category: 'Electronics',
      price: 25000,
      condition: 'Like New',
      image: 'https://placehold.co/400x300?text=Laptop'
    },
    {
      id: 3,
      name: 'Study Table',
      description: 'Study table for college students.',
      category: 'Furniture',
      price: 1200,
      condition: 'Good',
      image: 'https://placehold.co/400x300?text=Table'
    },
    {
      id: 4,
      name: 'College Bag',
      description: 'College bag in good condition.',
      category: 'Others',
      price: 500,
      condition: 'Used',
      image: 'https://placehold.co/400x300?text=Bag'
    }
  ];

  getProducts(): Product[] {
    const saved = localStorage.getItem(this.storageKey);

    if (saved) {
      return JSON.parse(saved);
    }

    this.saveProducts(this.defaultProducts);
    return this.defaultProducts;
  }

  saveProducts(products: Product[]) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(products)
    );
  }

  addProduct(product: Omit<Product, 'id'>) {
    const currentProducts = this.getProducts();

    const newProduct: Product = {
      ...product,
      id: Date.now()
    };

    currentProducts.unshift(newProduct);

    this.saveProducts(currentProducts);

    return newProduct;
  }

  getProductById(id: number): Product | undefined {
    return this.getProducts().find(product => product.id === id);
  }
}
