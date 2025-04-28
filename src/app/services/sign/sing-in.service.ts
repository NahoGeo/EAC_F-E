import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs'
import { Response } from 'src/app/interfaces/response';
import { User } from 'src/app/interfaces/user';
import { UserType } from 'src/app/interfaces/user-type';
import links from '../links';

@Injectable({
  providedIn: 'root'
})
export class SingInService {

  private apiLink = `${links}/sign` //'http://localhost:3000/api/sign' 

  constructor(private httpClient: HttpClient) { }

  signIn(user: User, userType: UserType | string): Observable<Response> {
    return this.httpClient.post<any>(`${this.apiLink}/sign-in/${userType}`, user)
  }
}
