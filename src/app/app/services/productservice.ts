import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

export interface Product {
  id?: number;
  name: string;
  lote: string;
  unit_measure: string;
  expiration_date: string | null;
  category_id: number;
  created_at?: string;
  updated_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://tu-backend-api.com/api/products'; // Reemplaza con la URL de tu API

  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();
  private allProducts: Product[] = [];

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap(products => {
        this.allProducts = products;
        this.productsSubject.next(this.allProducts);
      })
    );
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.allProducts = this.allProducts.filter(p => p.id !== id);
        this.productsSubject.next(this.allProducts);
      })
    );
  }

  filterProducts(searchTerm: string): void {
    if (!searchTerm) {
      this.productsSubject.next(this.allProducts);
    } else {
      const filtered = this.allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      this.productsSubject.next(filtered);
    }
  }
}
