import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserType } from '../interfaces/user-type';
import links from './links';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private apiLink = `${links}`

  constructor(private httpClient: HttpClient) { }

  getUsers(userType: UserType | string, limit: any, skip: any, filter: string): Observable<any> {
    let params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip)
      .set('filter', filter)
    return this.httpClient.get<any>(`${this.apiLink}/${userType}`, { params })
  }

  getUser(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/users/${id}`)
  }
}
