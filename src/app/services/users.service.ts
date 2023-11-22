import { HttpClient } from '@angular/common/http';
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

  getUsers(userType: UserType): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/${userType}`)
  }

  getUser(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink2}/users/${id}`)
  }
}
