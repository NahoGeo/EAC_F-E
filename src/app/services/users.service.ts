import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserType } from '../interfaces/user-type';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private apiLink = 'http://localhost:3000/api'
  private apiLink2 = 'http://192.168.1.5:3000/api'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api'

  constructor(private httpClient: HttpClient) { }

  getUsers(userType: UserType | string, limit: any, skip: any, filter: string): Observable<any> {
    console.log(filter)
    let params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip)
      .set('filter', filter)
    return this.httpClient.get<any>(`${this.apiLink2}/${userType}`, { params })
  }

  getUser(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/users/${id}`)
  }
}
