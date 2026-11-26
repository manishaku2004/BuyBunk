
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export type UserRole = 'buyer' | 'seller';

export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  roles: UserRole[];
  college?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/auth';

  // Logged-in user
  currentUser = signal<User | null>(
    this.getSavedUser()
  );

  private getSavedUser(): User | null {
    const savedUser = localStorage.getItem('buybunk_user');

    return savedUser ? JSON.parse(savedUser) : null;
  }

  // Login
 login(email: string, password: string): Observable<User> {

  return this.http.post<User>(
    `${this.apiUrl}/login`,
    { email, password }
  );

}

  // Registration
  register(userData: any): Observable<User> {

    return this.http.post<User>(
      `${this.apiUrl}/register`,
      userData
    );
  }

  // Save user
  setUser(user: User): void {

    this.currentUser.set(user);

    localStorage.setItem(
      'buybunk_user',
      JSON.stringify(user)
    );
  }

  // Logout
  logout(): void {

    localStorage.removeItem('buybunk_user');

    this.currentUser.set(null);
  }

}
