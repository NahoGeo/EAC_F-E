import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/product';
import { LocalStorageService } from './local-storage.service';
import links from './links';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiLink = `${links}/products`

  constructor(
    private httpClient: HttpClient
  ) { }

  getProducts(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}`)
  }

  getProduct(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/${id}`)
  }

  saveProduct(body: FormData): Observable<any> {
    return this.httpClient.post<any>(`${this.apiLink}`, body)
  }

  editProduct(id: string, body: Product): Observable<any> {
    return this.httpClient.put<any>(`${this.apiLink}/${id}`, body)
  }

  editProductWithImg(id: string, body: FormData): Observable<any> {
    return this.httpClient.put<any>(`${this.apiLink}/img/${id}`, body)
  }

  deleteProduct(id: string): Observable<any> {
    return this.httpClient.delete<any>(`${this.apiLink}/${id}`)
  }

}
