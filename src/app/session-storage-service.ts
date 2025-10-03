import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SessionStorageService {
  set(key: string, value: string) {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(key, value);
    }
  }

  get(key: string): string | null {
    if (typeof sessionStorage !== 'undefined') {
      return sessionStorage.getItem(key);
    }
    return null;
  }

  clear() {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.clear();
    }
  }
}
