import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthServices } from '../../services/auth-services';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name = '';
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

  register() {
    if (!this.name) {
      this.showFeedback('Full name is required.', 'error');
      return;
    }
    if (this.name.trim().length < 2) {
      this.showFeedback('Full name must be at least 2 characters.', 'error');
      return;
    }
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
      name: this.name.trim(),
      email: this.email,
      password: this.password,
    };

    this.auth_services.register(data).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.showFeedback('Registration successful! Redirecting to login...', 'success');
        
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        const errorMessage = err.error?.message || 'Registration failed. Email might already be registered.';
        this.showFeedback(errorMessage, 'error');
      },
    });
  }
}
