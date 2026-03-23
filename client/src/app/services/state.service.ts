import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';

export interface AppState {
  user?: any;
  team?: any;
  project?: any;
  [key: string]: any;
}

@Injectable({ providedIn: 'root' })
export class StateService {
  private readonly STORAGE_KEY = 'appState';
  private state = new BehaviorSubject<AppState>(this.loadState());

  // Set a state slice
  set<T = any>(key: keyof AppState, value: T): void {
    const current = { ...this.state.value, [key]: value };
    this.state.next(current);
    this.saveState(current);
  }

  // Get a state slice (snapshot)
  get<T = any>(key: keyof AppState): T | undefined {
    return this.state.value[key];
  }

  // Select a state slice as observable (reactive)
  select<T = any>(key: keyof AppState): Observable<T | undefined> {
    return this.state.asObservable().pipe(
      map(state => state[key]),
      distinctUntilChanged()
    );
  }

  // Remove a state slice
  clear(key: keyof AppState): void {
    const current = { ...this.state.value };
    delete current[key];
    this.state.next(current);
    this.saveState(current);
  }

  // Clear all state
  clearAll(): void {
    this.state.next({});
    this.saveState({});
  }

  // Actions (example: login, logout, setTeam, setProject)
  login(user: any) {
    this.set('user', user);
  }
  logout() {
    this.clear('user');
    this.clear('team');
    this.clear('project');
  }
  setTeam(team: any) {
    this.set('team', team);
  }
  setProject(project: any) {
    this.set('project', project);
  }

  // Selectors
  isLoggedIn(): Observable<boolean> {
    return this.select('user').pipe(map(user => !!user));
  }
  currentUserRole(): Observable<string | undefined> {
    return this.select('user').pipe(map(user => user?.role));
  }

  // Persistence
  private saveState(state: AppState) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
  }
  private loadState(): AppState {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }
}
