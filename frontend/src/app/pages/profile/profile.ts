import { Component, OnInit, Injector } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, take } from 'rxjs/operators';
import { AuthServices } from '../../services/auth-services';
import { Courses } from '../../services/courses';
import { CourseModel } from '../../model/course';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  enrolledCourses: CourseModel[] = [];
  isLoadingCourses = false;
  activeTab: 'courses' | 'settings' = 'courses';

  // Settings form fields
  name = '';
  email = '';
  newPassword = '';

  // Toast feedback
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  constructor(
    protected auth: AuthServices,
    private coursesService: Courses,
    private router: Router,
    private injector: Injector
  ) {}

  ngOnInit(): void {
    if (!this.auth.isCheckingAuth()) {
      this.initProfile();
    } else {
      toObservable(this.auth.isCheckingAuth, { injector: this.injector })
        .pipe(
          filter((checking) => !checking),
          take(1)
        )
        .subscribe(() => {
          this.initProfile();
        });
    }
  }

  initProfile(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    const user = this.auth.currentUser();
    if (user) {
      this.name = user.name || '';
      this.email = user.email || '';
    }

    this.loadEnrolledCourses();
  }

  loadEnrolledCourses(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const enrolled = localStorage.getItem('enrolledCourses');
        if (!enrolled) {
          this.enrolledCourses = [];
          return;
        }

        const ids = JSON.parse(enrolled) as string[];
        if (ids.length === 0) {
          this.enrolledCourses = [];
          return;
        }

        this.isLoadingCourses = true;
        this.coursesService.getcourses().subscribe({
          next: (allCourses) => {
            this.enrolledCourses = allCourses.filter(c => c._id && ids.includes(c._id));
            this.isLoadingCourses = false;
          },
          error: (err) => {
            console.error(err);
            this.isLoadingCourses = false;
          }
        });
        return;
      }
    } catch (e) {
      console.error('loadEnrolledCourses localStorage error:', e);
    }
    this.enrolledCourses = [];
  }

  saveSettings(): void {
    if (!this.name || !this.email) {
      this.showFeedback('Name and Email are required.', 'error');
      return;
    }

    const current = this.auth.currentUser();
    if (current) {
      const updatedUser = {
        ...current,
        name: this.name,
        email: this.email
      };
      this.auth.currentUser.set(updatedUser);
      this.showFeedback('Profile settings saved successfully!', 'success');
      this.newPassword = '';
    }
  }

  showFeedback(message: string, type: 'success' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 4000);
  }
}
