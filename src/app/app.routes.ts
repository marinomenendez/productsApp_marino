import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products.page').then( m => m.ProductsPage)
  },
  {
    path: 'product-form',
    loadComponent: () => import('./pages/product-form/product-form.page').then( m => m.ProductFormPage)
  },
    {
    path: 'product-form/:id',
    loadComponent: () => import('./pages/product-form/product-form.page').then( m => m.ProductFormPage)
  },
];
