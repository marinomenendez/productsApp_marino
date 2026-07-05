import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Products {

  api = 'http://'+window.location.hostname+':3000/api/products';

  async getProducts() {
    const response = await fetch(this.api);
    return await response.json();
  }

  async getProduct(id: number) {
    const response = await fetch(`${this.api}/${id}`);
    return await response.json();
  }

  async create(product: any) {
    await fetch(this.api, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(product)
    });
    
  }

  async update(id: number, product: any) {
    await fetch(
      `${this.api}/${id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
      }
    );
  }

  async delete(id: number) {
    await fetch(
      `${this.api}/${id}`,
      {
        method: 'DELETE'
      }
    );
  }

}
