import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonButton, IonItem, IonInput } from '@ionic/angular/standalone';
import { Products } from 'src/app/services/products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.page.html',
  styleUrls: ['./product-form.page.scss'],
  standalone: true,
  imports: [IonItem, IonButton, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonInput]
})
export class ProductFormPage implements OnInit {

  name = "";
  stock = 0;
  price = 0;

  constructor(private service: Products, private router: Router)
  {}

  ngOnInit() {
  }

  async save() {
    await this.service.create({
      name: this.name,
      stock: this.stock,
      price: this.price
    });

    this.router.navigate( ['/products'] );
  }

}
