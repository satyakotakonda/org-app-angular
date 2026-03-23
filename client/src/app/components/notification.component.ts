import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="notification" [ngClass]="{
      'bg-green-500': notification.type === 'success',
      'bg-red-500': notification.type === 'error'
    }" class="fixed top-4 right-4 px-6 py-3 rounded shadow-lg text-white z-50 transition-all duration-300">
      {{ notification.message }}
    </div>
  `,
  styles: []
})
export class NotificationComponent implements OnInit {
  notification: Notification | null = null;

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.notificationService.notification$.subscribe(n => {
      this.notification = n;
    });
  }
}
