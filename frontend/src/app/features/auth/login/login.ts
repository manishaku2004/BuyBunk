
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, User } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';

  selectedRole: 'buyer' | 'seller' = 'buyer';

  errorMessage = '';
  loading = false;

  login() {

    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }

    this.loading = true;

    this.authService.login(this.email, this.password)
      .subscribe({

        next: (user: User) => {

          this.loading = false;

          // Check selected role
          if (!user.roles.includes(this.selectedRole)) {

            this.errorMessage =
              `You are not registered as ${this.selectedRole}`;

            return;
          }

          // Save user information
          localStorage.setItem(
            'buybunk_user',
            JSON.stringify(user)
          );

          // Redirect according to selected role
          if (this.selectedRole === 'buyer') {

            this.router.navigate(['/buyer-dashboard']);

          } else if (this.selectedRole === 'seller') {

            this.router.navigate(['/seller-dashboard']);

          }

        },

        error: (error) => {

          this.loading = false;

          this.errorMessage =
            error.error?.message || 'Invalid email or password';

        }

      });

  }
}
