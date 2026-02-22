import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private storageKey = 'mploycheck_users';

  constructor() {
    // Initialize localStorage if empty
    if (!localStorage.getItem(this.storageKey)) {
      const defaultUsers = [
        { id: 101, name: 'John Smith', role: 'General User' },
        { id: 102, name: 'Alice Brown', role: 'General User' },
        { id: 103, name: 'David Wilson', role: 'General User' }
      ];

      localStorage.setItem(this.storageKey, JSON.stringify(defaultUsers));
    }
  }

  private getUsersFromStorage(): any[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private saveUsersToStorage(users: any[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  getRecords(): Observable<any[]> {
    const users = this.getUsersFromStorage();
    return of(users).pipe(delay(1000));
  }

  addUser(user: any): Observable<any> {
    const users = this.getUsersFromStorage();
    users.push(user);
    this.saveUsersToStorage(users);
    return of(user).pipe(delay(1000));
  }

  deleteUser(id: number): Observable<any> {
    let users = this.getUsersFromStorage();
    users = users.filter(u => u.id !== id);
    this.saveUsersToStorage(users);
    return of(true).pipe(delay(1000));
  }

}
