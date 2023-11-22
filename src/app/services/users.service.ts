import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
declare type UserType = 'customers' | 'clients' | 'users'

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private apiLink = 'http://localhost:3000/api'
  private apiLink2 = 'http://192.168.1.19:3000/api'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api'

  constructor(private httpClient: HttpClient) { }

  getUsers(userType: UserType, limit: any, skip: any): Observable<any> {
    let params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip);
    return this.httpClient.get<any>(`${this.apiLink2}/${userType}`, { params })
  }

  getUser(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/users/${id}`)
  }
}
