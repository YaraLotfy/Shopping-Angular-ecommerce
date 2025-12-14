import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';

interface User {
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  private loggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  loggedIn$ = this.loggedInSubject.asObservable();

  constructor(private router: Router) { }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedInSync(): boolean {
    return this.hasToken();
  }

  login(email: string, password: string): Observable<boolean> {
    const stored = localStorage.getItem(this.USER_KEY);
    if (!stored) {
      return of(false);
    }
    const user: User = JSON.parse(stored);
    if (user.email === email && user.password === password) {
      localStorage.setItem(this.TOKEN_KEY, 'dummy-token');
      this.loggedInSubject.next(true);
      return of(true);
    }
    return of(false);
  }

  register(name: string, email: string, password: string): Observable<boolean> {
    const user: User = { name, email, password };
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    // auto login
    localStorage.setItem(this.TOKEN_KEY, 'dummy-token');
    this.loggedInSubject.next(true);
    return of(true);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.loggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  getUserName(): string | null {
    const stored = localStorage.getItem(this.USER_KEY);
    if (!stored) {
      return null;
    }
    const user: User = JSON.parse(stored);
    return user.name;
  }
}
