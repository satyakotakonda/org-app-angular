import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';
  loading = false;
  theme: 'light' | 'dark';
  lang: 'en' | 'nl';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private userService: UserService,
    private authService: AuthService,
    private themeService: ThemeService,
    public languageService: LanguageService,
    private stateService: StateService,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
    this.theme = this.themeService.getTheme();
    this.themeService.applySavedTheme();
    this.lang = this.languageService.getLanguage();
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
  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    const { email, password } = this.loginForm.value;
    this.http.post<{ accessToken: string, refreshToken?: string, user?: any }>('/api/login', { email, password }).subscribe({
      next: (res) => {
        localStorage.setItem('accessToken', res.accessToken);
        if (res.refreshToken) {
          localStorage.setItem('refreshToken', res.refreshToken);
        }
        if (res.user) {
          this.stateService.login(res.user);
        }
        this.authService.startRefreshTokenTimer();
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error?.error || this.languageService.t('loginFailed');
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
