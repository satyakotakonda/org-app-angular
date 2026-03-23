import { Component, Input, OnInit } from '@angular/core';
import { StateService } from '../../services/state.service';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'app-project',
	templateUrl: './project.component.html',
	styleUrls: ['./project.component.css']
})
export class ProjectComponent implements OnInit {
	user$: Observable<any>;
	@Input() dashboardData: any;
	dashboardDataFromRoute: any;

	constructor(private stateService: StateService, private route: ActivatedRoute) {
		this.user$ = this.stateService.select('user');
	}

	ngOnInit() {
		// Get data passed via router
		this.dashboardDataFromRoute = this.route.snapshot.data['dashboardData'];
	}
}
