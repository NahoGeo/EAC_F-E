import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Carousel } from '../interfaces/carousel';

@Injectable({
  providedIn: 'root'
})
export class CarouselService {

  private apiLink = 'http://localhost:3000/api/carousel'
  private apiLink2 = 'http://192.168.1.5:3000/api/carousel'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api/carousel'
  private apiPython = 'http://127.0.0.1:5000/api/carousel'
  private apiPython2 = 'http://192.168.1.5:5000/api/carousel'

  constructor(private httpClient: HttpClient) { }

  getCarousels(): Observable<any> {
    return this.httpClient.get<any>(this.apiPython2)
  }

  getCarousel(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/${id}`)
  }

  /**
   * it save the carousel on the database
   */
  saveCarousel(body: FormData): Observable<any> {
    return this.httpClient.post<any>(`${this.apiPython2}`, body)
  }

  /**
   * Edit an existing carousel
   */
  editCarousel(id: string, body: Carousel): Observable<any> {
    return this.httpClient.put<any>(`${this.apiPython2}/${id}`, body)
  }

  editCarouselWithImg(id: string, body: FormData): Observable<any> {
    return this.httpClient.put<any>(`${this.apiPython2}/img/${id}`, body)
  }

  deleteCarousel(id: string): Observable<any> {
    return this.httpClient.delete<any>(`${this.apiPython2}/${id}`)
  }
}
