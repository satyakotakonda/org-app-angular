
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { StateService } from '../../services/state.service';
import { TeamService, Team } from '../../services/team.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {
  user$: Observable<any>;
  teams: Team[] = [];
  loading = true;
  error = '';

  @Output() teamsLoaded = new EventEmitter<Team[]>();

  constructor(private stateService: StateService, private teamService: TeamService) {
    this.user$ = this.stateService.select('user');
  }

  ngOnInit() {
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        this.teams = teams;
        this.loading = false;
        this.teamsLoaded.emit(teams);
      },
      error: (err) => {
        this.error = 'Failed to load teams.';
        this.loading = false;
      }
    });
  }
}
