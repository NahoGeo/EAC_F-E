import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user';
import { LocalStorageService } from './local-storage.service';
import { WebConfig } from '../interfaces/web-config';
import links from './links';

@Injectable({
  providedIn: 'root'
})
export class WebConfigService {

  private apiLink = `${links}/config`

  constructor(
    private httpClient: HttpClient,
    private storageSvc: LocalStorageService
  ) { }

  getWebConfigs(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/web-configs`)
  }

  setCarouselConfig(carouselConfig: WebConfig): Observable<any> {
    let user: User = this.storageSvc.getItem('user')
    return this.httpClient.put<any>(`${this.apiLink}/set-carousel-status/${user._id}`, carouselConfig)
  }

  setTopProdConfig(topProdConfig: WebConfig): Observable<any> {
    let user: User = this.storageSvc.getItem('user')
    return this.httpClient.put<any>(`${this.apiLink}/set-top-prod-status/${user._id}`, topProdConfig)
  }
}