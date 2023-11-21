import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs'
import { Response } from 'src/app/interfaces/response';
import { User } from 'src/app/interfaces/user';
declare type UserType = 'customer'|'client'|'user'

@Injectable({
  providedIn: 'root'
})
export class SingInService {

  private apiLink = 'http://localhost:3000/api/sign'
  private apiLink2 = 'http://192.168.1.19:3000/api/sign'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api/sign'

  constructor(private httpClient: HttpClient) { }

  signIn(user: User, userType:UserType): Observable<Response> {
    return this.httpClient.post<any>(`${this.apiLink2}/sign-in/${userType}`, user)
  }
}
