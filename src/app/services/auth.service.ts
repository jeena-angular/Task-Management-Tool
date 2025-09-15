import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users = [
    { id: 1, username: 'admin', password: 'admin123' },
    { id: 2, username: 'user1', password: 'password1' }
  ];

  private userKey = 'app_user';

  constructor() {}


  login(uname: string, pswd: string): Observable<boolean> {
    return of(this.users).pipe(
      map(users => {
        const result = users.find(u => u.username === uname && u.password === pswd);
        if (result) {
          localStorage.setItem(this.userKey, JSON.stringify({ id: result.id, username: result.username }));
          return true;
        }
        return false;
      })
    );
  }

  logout() {
    localStorage.removeItem(this.userKey);
  }

  getCurrentUser(): { id: number; username: string } | null {
    const raw = localStorage.getItem(this.userKey);
    return raw ? JSON.parse(raw) : null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.userKey);
  }
}
