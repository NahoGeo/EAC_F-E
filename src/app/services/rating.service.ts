import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { Observable } from 'rxjs';
import links from './links';

@Injectable({
  providedIn: 'root'
})
export class RatingService {

  private apiLink = `${links}/rating`

  constructor(
    private httpClient: HttpClient,
    private storageSvc: LocalStorageService
  ) { }

  getRating(id: string): Observable<any> {
    return this.httpClient.get<any>(`${this.apiLink}/${id}`)
  }
}
