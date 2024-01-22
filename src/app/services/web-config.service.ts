import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user';
import { LocalStorageService } from './local-storage.service';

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

  getTopProductsConfig(): Observable<any> {
    let user: User = this.storageSvc.getItem('user')
    if(user){
      let params = new HttpParams()
      .set('userId', user._id!)
      return this.httpClient.get<any>(`${this.apiLink2}/top-prod-status`, { params })
    }else{
      return this.httpClient.get<any>(`${this.apiLink2}/top-prod-status`)
    }
  }

  setTopProductsConfig(configsId: string, topProdStatus: boolean): Observable<any> {
    let user: User = this.storageSvc.getItem('user')
    let body = {
      userId: user._id,
      configsId,
      topProdStatus
    }
    return this.httpClient.put<any>(`${this.apiLink2}/set-top-prod-status`, body)
  }
}