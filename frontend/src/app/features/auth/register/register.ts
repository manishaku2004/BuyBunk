
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private authService = inject(AuthService);
  private router = inject(Router);

  user = {
    name: '',
    email: '',
    college: '',
    studentId: '',
    phone: '',
    password: '',
    roles: ['buyer'] as ('buyer' | 'seller')[]
  };

  confirmPassword = '';
  acceptedTerms = false;
  errorMessage = '';
  loading = false;

  onRegister() {

    this.errorMessage = '';

    if (this.user.password !== this.confirmPassword) {
      this.errorMessage = 'Password does not match!';
      return;
    }

    if (this.user.roles.length === 0) {
      this.errorMessage = 'Please select your role!';
      return;
    }

    this.loading = true;

    this.authService.register(this.user).subscribe({

      next: (response) => {

        this.loading = false;

        alert('Registration successful!');

        this.router.navigate(['/login']);

      },

      error: (error) => {

        this.loading = false;

        this.errorMessage =
          error.error?.message || 'Registration failed!';

      }

    });

  }
}
