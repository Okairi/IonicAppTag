import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/angular';

import {
  Product,
  ProductsServices
} from '../services/products-services';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    IonItem,
    IonLabel
  ]
})
export class ProductListPage implements OnInit {

  products: Product[] = [];

  productService = inject(ProductsServices);

    private cdr = inject(ChangeDetectorRef);



  ngOnInit() {

    this.productService.getAll().subscribe(response => {

      console.log('Productos:', response.results);

      this.products = response.results;

            this.cdr.detectChanges();

      console.log('Products asignados:', this.products);

    });

  }
}
