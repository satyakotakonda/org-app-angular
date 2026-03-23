import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { interval, Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private refreshSubscription?: Subscription;

  constructor(private http: HttpClient) {}

  startRefreshTokenTimer() {
    // Refresh every 3 minutes (180000 ms)
    this.refreshSubscription = interval(180000).subscribe(() => {
      this.refreshToken();
    });
  }

  stopRefreshTokenTimer() {
    this.refreshSubscription?.unsubscribe();
  }

  refreshToken() {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return;
    this.http.post<{ accessToken: string, refreshToken?: string }>('/api/refresh-token', { refreshToken }).subscribe({
      next: (res) => {
        localStorage.setItem('accessToken', res.accessToken);
        if (res.refreshToken) {
          localStorage.setItem('refreshToken', res.refreshToken);
        }
      },
      error: (err) => {
        console.error('Token refresh failed', err);
        this.logout();
      }
    });
  }

  logout() {
    this.stopRefreshTokenTimer();
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
}
