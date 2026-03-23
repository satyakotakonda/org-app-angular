import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { TeamComponent } from '../team/team.component';
import { Team } from '../../services/team.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, TeamComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  theme: 'light' | 'dark';
  lang: 'en' | 'nl';
  teamsFromChild: Team[] = [];

  constructor(
    private themeService: ThemeService,
    private authService: AuthService,
    private router: Router,
    public languageService: LanguageService
  ) {
    this.theme = this.themeService.getTheme();
    this.themeService.applySavedTheme();
    this.lang = this.languageService.getLanguage();
  }

  onTeamsLoaded(teams: Team[]) {
    this.teamsFromChild = teams;
    // You can now use this.teamsFromChild in the dashboard
  }

  onThemeChange(event: Event) {
    const value = (event.target as HTMLSelectElement | null)?.value as 'light' | 'dark' | undefined;
    if (value) {
      this.theme = value;
      this.themeService.setTheme(value);
    }
  }

  onLangChange(event: Event) {
    const value = (event.target as HTMLSelectElement | null)?.value as 'en' | 'nl' | undefined;
    if (value) {
      this.lang = value;
      this.languageService.setLanguage(value);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToTeams() {
    this.router.navigate(['/dashboard', 'teams']); // Navigates to /dashboard/teams
  }
}
