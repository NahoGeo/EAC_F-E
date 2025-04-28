import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Carousel } from '../interfaces/carousel';
import { LocalStorageService } from './local-storage.service';
import { User } from '../interfaces/user';
import links from './links';

@Injectable({
  providedIn: 'root'
})
export class CarouselService {

  private apiLink = `${links}/carousel`

  constructor(
    private httpClient: HttpClient,
    private storageSvc: LocalStorageService
  ) { }

  getCarousels(page: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/${page}`)
  }

  getCarousel(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/${id}`)
  }

  setMainImage(imgsList: Array<Carousel>) {
    let user: User = this.storageSvc.getItem('user')
    return this.httpClient.put<any>(`${this.apiLink}/set-main-img/${user._id}`, imgsList)
  }

  /**
   * it save the carousel on the database
   */
  saveCarousel(body: FormData): Observable<any> {
    return this.httpClient.post<any>(`${this.apiLink}`, body)
  }

  /**
   * Edit an existing carousel
   */
  editCarousel(id: string, body: Carousel): Observable<any> {
    return this.httpClient.put<any>(`${this.apiLink}/${id}`, body)
  }

  editCarouselWithImg(id: string, body: FormData): Observable<any> {
    return this.httpClient.put<any>(`${this.apiLink}/img/${id}`, body)
  }

  deleteCarousel(id: string): Observable<any> {
    return this.httpClient.delete<any>(`${this.apiLink}/${id}`)
  }
}
