import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
import { User } from 'src/app/interfaces/user';
import { UserType } from 'src/app/interfaces/user-type';
import links from '../links';

@Injectable({
  providedIn: 'root'
})
export class SingUpService {

  private apiLink = `${links}/sign`

  constructor(private httpClient: HttpClient) { }

  /**
   *  Gets all the user in the DB
   * @returns an array with all the users in the DB
   */
  getUsers(): Observable<Array<User>> {
    return this.httpClient.get<any>(`${this.apiLink}`)
  }

  getUser(id: string | number): Observable<User> {
    return this.httpClient.get<any>(`${this.apiLink}/${id}`)
  }

  signUp(body: User, userType: UserType | string): Observable<any> {
    return this.httpClient.post<User>(`${this.apiLink}/sign-up/${userType}`, body)
  }

  editUser(id: string | number, body: User): Observable<any> {
    return this.httpClient.put<User>(`${this.apiLink}/${id}`, body)
  }

  deleteUser(id: string | number): Observable<any> {
    return this.httpClient.delete<any>(`${this.apiLink}/${id}`)
  }
}
