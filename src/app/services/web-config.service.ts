import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user';
import { LocalStorageService } from './local-storage.service';
import { WebConfig } from '../interfaces/web-config';

@Injectable({
  providedIn: 'root'
})
export class WebConfigService {

  private apiLink = 'http://localhost:3000/api/config'
  private apiLink2 = 'http://192.168.1.5:3000/api/config'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api/config'

  constructor(
    private httpClient: HttpClient,
    private storageSvc: LocalStorageService
  ) { }

  getWebConfigs(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/web-configs`)
  }

  setCarouselConfig(carouselConfig: WebConfig): Observable<any> {
    let user: User = this.storageSvc.getItem('user')
    return this.httpClient.put<any>(`${this.apiLink2}/set-carousel-status/${user._id}`, carouselConfig)
  }

  setTopProdConfig(topProdConfig: WebConfig): Observable<any> {
    let user: User = this.storageSvc.getItem('user')
    return this.httpClient.put<any>(`${this.apiLink2}/set-top-prod-status/${user._id}`, topProdConfig)
  }
}