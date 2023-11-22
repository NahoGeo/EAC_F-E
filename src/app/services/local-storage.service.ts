import { Injectable } from '@angular/core';
declare type Key = 'user'

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  save(key: Key, value: any) {
    value = JSON.stringify(value)
    localStorage.setItem(key, value)
  }

  getItem(key: string) {
    let item = localStorage.getItem(key)
    return JSON.parse(item!)
  }
}
