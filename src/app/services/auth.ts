import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private storageKey = 'mploycheck_role';

  login(role: string) {
    localStorage.setItem(this.storageKey, role);
  }

  getRole(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  logout() {
    localStorage.removeItem(this.storageKey);
  }

}
