import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  save(key: string, value: any) {
    value = JSON.stringify(value)
    localStorage.setItem(key, value)
  }

  getItem(key: string) {
    let item = localStorage.getItem(key)
    return JSON.parse(item!)
  }
}
