// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface Product {
//   id: number;
//   title: string;
//   price: number;
//   description: string;
//   image: string;
// }

// @Injectable()
// export class ProductService {
//   private readonly API_URL = 'https://fakestoreapi.com/products';

//   constructor(private http: HttpClient) { }

//   getProducts(): Observable<Product[]> {
//     return this.http.get<Product[]>(this.API_URL);
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

@Injectable()
export class ProductService {
  private readonly API_URL = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.API_URL);
  }

      getProductsByApiCategory({ apiCategory }: { apiCategory: string; }): Observable<Product[]> {
      return this.http.get<Product[]>(
        `${this.API_URL}/category/${encodeURIComponent(apiCategory)}`
      );
    }

  getProductById(id: number) {
  return this.http.get<Product>(`${this.API_URL}/${id}`);
}

}

