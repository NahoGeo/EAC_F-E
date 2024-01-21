import { Injectable } from '@angular/core';
declare type Key = 'user'|'topProdStatus'

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  save(key: Key, value: any) {
    value = JSON.stringify(value)
    localStorage.setItem(key, value)
  }

  getItem(key: Key) {
    let item = localStorage.getItem(key)
    return JSON.parse(item!)
  }

  deleteItem(key: Key) {
    localStorage.removeItem(key)
  }
}
