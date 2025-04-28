import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
import links from './links';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiLink = `${links}`

  constructor(private httpClient: HttpClient) { }

  /**
   * upload image
   * 
   * @param link it is use to set the end point after "/upload/..."
   * @param body is the image to send as FormData
   */
  uploadImage(body: FormData, link: string): Observable<any> {
    return this.httpClient.post<any>(`${this.apiLink}/upload/${link}`, body)
  }

  getRoles(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/sign/roles`)
  }
}
