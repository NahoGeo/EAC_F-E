import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiLink = 'http://localhost:3000/api'
  private apiLink2 = 'http://192.168.1.19:3000/api'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api'

  constructor(private httpClient: HttpClient) { }

  /**
   * upload image
   * 
   * @param link it is use to set the end point after "/upload/..."
   * @param body is the image to send as FormData
   */
  uploadImage(body: FormData, link: string): Observable<any> {
    return this.httpClient.post<any>(`${this.apiLink2}/upload/${link}`, body)
  }
  
  getRoles(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/sign/roles`)
  }
}
