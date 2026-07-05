import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonButton, IonItem, IonInput } from '@ionic/angular/standalone';
import { Products } from 'src/app/services/products';
import { Product } from 'src/app/models/product.model';
import { ActivatedRoute, Router } from '@angular/router';
import { UnaryFunction } from 'rxjs';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.page.html',
  styleUrls: ['./product-form.page.scss'],
  standalone: true,
  imports: [IonItem, IonButton, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonInput]
})
export class ProductFormPage implements OnInit {

  id: number | undefined;
  name: string | undefined = "";
  stock: number | undefined = 0;
  price: number | undefined = 0;
  p: Product | null = null;

  constructor(private service: Products, private router: Router, private activeRouter: ActivatedRoute)
  {}

  async ngOnInit() {
    const id = this.activeRouter.snapshot.paramMap.get('id');
    if (id)
    {
      console.log("productForm ngOnInit() "+id);
      this.p = await this.service.getProduct( parseInt(id) );

      this.id = this.p?.id;

      this.name = this.p?.name;
      this.stock = this.p?.stock;
      this.price = this.p?.price;
    }

  }

  async save() {
    if (this.id) {
      await this.service.update(this.id!, {
        name: this.name,
        stock: this.stock,
        price: this.price
      });
    }
    else {
      await this.service.create({
        name: this.name,
        stock: this.stock,
        price: this.price
      });
    }

    this.router.navigate( ['/products'] );
  }

}
