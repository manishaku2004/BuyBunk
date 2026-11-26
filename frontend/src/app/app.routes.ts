
import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Sell } from './features/sell/sell';
import { Search } from './features/search/search';
import { Products } from './features/products/products';
import { Category } from './features/category/category';
import { ProductCard } from './features/products/product-card';


export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'sell',
    component: Sell
  },
  {
    path: 'search',
    component: Search
  },
  {
    path: 'products',
    component: Products
  },
  {
    path: 'category/:name',
    component: Category
  },
  {
    path: 'product/:id',
    component: ProductCard
  },
  {
    path: '**',
    redirectTo: ''
  }
];
