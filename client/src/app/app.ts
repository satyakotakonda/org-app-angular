import { Component, OnInit } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { LanguageService } from './services/language.service';
import { RouterOutlet } from '@angular/router';
import { NotificationComponent } from './components/notification.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title: string;
  constructor(private themeService: ThemeService, public languageService: LanguageService) {
    this.title = this.languageService.t('appTitle');
  }
  ngOnInit() {
    this.themeService.applySavedTheme();
    this.title = this.languageService.t('appTitle');
  }
}
