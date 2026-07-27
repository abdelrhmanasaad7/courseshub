import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthServices } from '../../services/auth-services';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  
  isLoading = false;
  showPassword = false;
  
  // Toast state
  showToastState = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  constructor(
    private auth_services: AuthServices,
    private router: Router
  ) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  showFeedback(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToastState = true;
    setTimeout(() => {
      this.showToastState = false;
    }, 4000);
  }

  validateEmail(email: string): boolean {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  }

  login() {
    if (!this.email) {
      this.showFeedback('Email address is required.', 'error');
      return;
    }
    if (!this.validateEmail(this.email)) {
      this.showFeedback('Please enter a valid email address.', 'error');
      return;
    }
    if (!this.password) {
      this.showFeedback('Password is required.', 'error');
      return;
    }
    if (this.password.length < 6) {
      this.showFeedback('Password must be at least 6 characters.', 'error');
      return;
    }

    this.isLoading = true;
    const data = {
      email: this.email,
      password: this.password,
    };

    this.auth_services.login(data).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.auth_services.savetoken(res.token);
        this.showFeedback('Logged in successfully! Redirecting...', 'success');
        
        setTimeout(() => {
          const user = this.auth_services.currentUser();
          if (user?.role === 'admin') {
            this.router.navigate(['/admin-dashboard']);
          } else {
            this.router.navigate(['/']);
          }
        }, 1200);
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        const errorMessage = err.error?.message || 'Invalid email or password.';
        this.showFeedback(errorMessage, 'error');
      },
    });
  }
}