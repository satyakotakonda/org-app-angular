import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {
  user: User = {
    name: '',
    email: '',
    age: undefined
  };
  
  success = '';
  error = '';
  loading = false;

  constructor(private userService: UserService) { }

  onSubmit(): void {
    this.loading = true;
    this.success = '';
    this.error = '';

    this.userService.createUser(this.user).subscribe({
      next: (data) => {
        this.success = 'User created successfully!';
        this.loading = false;
        this.resetForm();
      },
      error: (err) => {
        this.error = 'Failed to create user. Please check your input.';
        this.loading = false;
        console.error('Error creating user:', err);
      }
    });
  }

  resetForm(): void {
    this.user = {
      name: '',
      email: '',
      age: undefined
    };
  }
}
