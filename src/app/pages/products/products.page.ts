import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonButton, IonList, IonItem } from '@ionic/angular/standalone';
import { Products } from 'src/app/services/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [IonItem, IonList, IonButton, IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, RouterLink]
})
export class ProductsPage implements OnInit {

  products: any[] = [];

  constructor(
    private service: Products
  ) {}

  ngOnInit() {}

  async ionViewWillEnter() { //método del ciclo de vida de ionic, no de angular, ojo con eso
    this.products = await this.service.getProducts();
  }
  async delete(id: number) {
    await this.service.delete(id);
    await this.ionViewWillEnter();
  }

}
