import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  type: 'success' | 'error';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notificationSubject = new BehaviorSubject<Notification | null>(null);

  get notification$(): Observable<Notification | null> {
    return this.notificationSubject.asObservable();
  }

  showSuccess(message: string) {
    this.notificationSubject.next({ type: 'success', message });
    this.autoClear();
  }

  showError(message: string) {
    this.notificationSubject.next({ type: 'error', message });
    this.autoClear();
  }

  clear() {
    this.notificationSubject.next(null);
  }

  private autoClear() {
    setTimeout(() => this.clear(), 3000);
  }
}
