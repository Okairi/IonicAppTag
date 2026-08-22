import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  active: boolean;
}

type ApiResponse = {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  results: Product[];
};

@Injectable({
  providedIn: 'root'
})
export class ProductsServices {

  private httpClient = inject(HttpClient);

  getAll(): Observable<ApiResponse> {
    return this.httpClient.get<ApiResponse>(
      'https://peticiones.online/api/products'
    );
  }
}
