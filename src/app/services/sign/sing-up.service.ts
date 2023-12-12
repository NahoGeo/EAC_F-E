import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
import { User } from 'src/app/interfaces/user';
import { UserType } from 'src/app/interfaces/user-type';

@Injectable({
  providedIn: 'root'
})
export class SingUpService {

  private apiLink = 'http://localhost:3000/api/sign'
  private apiLink2 = 'http://192.168.1.5:3000/api/sign'
  private apiLink3 = 'https://leech-massive-correctly.ngrok-free.app/api/sign'

  constructor(private httpClient: HttpClient) { }

  /**
   *  Gets all the user in the DB
   * @returns an array with all the users in the DB
   */
  getUsers(): Observable<Array<User>> {
    return this.httpClient.get<any>(`${this.apiLink2}`)
  }

  getUser(id: string | number): Observable<User> {
    return this.httpClient.get<any>(`${this.apiLink2}/${id}`)
  }

  signUp(body: User, userType: UserType | string): Observable<any> {
    return this.httpClient.post<User>(`${this.apiLink2}/sign-up/${userType}`, body)
  }

  editUser(id: string | number, body: User): Observable<any> {
    return this.httpClient.put<User>(`${this.apiLink2}/${id}`, body)
  }

  deleteUser(id: string | number): Observable<any> {
    return this.httpClient.delete<any>(`${this.apiLink2}/${id}`)
  }
}
