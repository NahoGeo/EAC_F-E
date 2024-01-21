import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/product';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiLink = 'http://localhost:3000/api/products'
  private apiLink2 = 'http://192.168.1.5:3000/api/products'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api/products'

  constructor(
    private httpClient: HttpClient
    ) { }

  getProducts(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}`)
  }

  getProduct(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/${id}`)
  }

  saveProduct(body: FormData): Observable<any> {
    return this.httpClient.post<any>(`${this.apiLink2}`, body)
  }

  editProduct(id: string, body: Product): Observable<any> {
    return this.httpClient.put<any>(`${this.apiLink2}/${id}`, body)
  }

  editProductWithImg(id: string, body: FormData): Observable<any> {
    return this.httpClient.put<any>(`${this.apiLink2}/img/${id}`, body)
  }

  deleteProduct(id: string): Observable<any> {
    return this.httpClient.delete<any>(`${this.apiLink2}/${id}`)
  }

}
