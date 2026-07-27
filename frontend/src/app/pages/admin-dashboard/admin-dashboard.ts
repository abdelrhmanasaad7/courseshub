import { Component, OnInit, Injector, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, take } from 'rxjs/operators';
import { Courses } from '../../services/courses';
import { CourseModel } from '../../model/course';
import { AuthServices } from '../../services/auth-services';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  courses: (CourseModel & { isdeleted?: boolean })[] = [];
  isLoading = signal(true);

  // Form states
  isModalOpen = false;
  isEditMode = false;
  selectedCourseId?: string;

  // Form fields
  title = '';
  price: number | null = null;
  instructor = '';
  category = '';
  lessoncount: number | null = null;
  studentcount: number | null = null;
  rating: number | null = null;

  // Toast feedback
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  // Stats
  totalCourses = 0;
  activeCourses = 0;
  averageRating = 0;
  totalStudents = 0;

  constructor(
    private coursesService: Courses,
    private auth: AuthServices,
    private router: Router,
    private injector: Injector
  ) {}

  ngOnInit(): void {
    if (!this.auth.isCheckingAuth()) {
      this.verifyAndLoad();
    } else {
      toObservable(this.auth.isCheckingAuth, { injector: this.injector })
        .pipe(
          filter((checking) => !checking),
          take(1)
        )
        .subscribe(() => {
          this.verifyAndLoad();
        });
    }
  }

  verifyAndLoad(): void {
    const user = this.auth.currentUser();
    if (!this.auth.isLoggedIn() || user?.role !== 'admin') {
      this.isLoading.set(false);
      this.showFeedback('Access denied. Admin privileges required.', 'error');
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1500);
      return;
    }

    this.loadCourses();
  }

  loadCourses(): void {
    this.isLoading.set(true);
    this.coursesService.getcourses(true).subscribe({
      next: (data) => {
        this.courses = data;
        this.calculateStats();
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
        this.showFeedback('Failed to load courses database.', 'error');
      }
    });
  }

  calculateStats(): void {
    this.totalCourses = this.courses.length;
    const active = this.courses.filter(c => !c.isdeleted);
    this.activeCourses = active.length;
    
    if (active.length > 0) {
      const sumRating = active.reduce((sum, c) => sum + (c.rating || 0), 0);
      this.averageRating = sumRating / active.length;

      this.totalStudents = active.reduce((sum, c) => sum + (c.studentcount || 0), 0);
    } else {
      this.averageRating = 0;
      this.totalStudents = 0;
    }
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.selectedCourseId = undefined;
    this.resetForm();
    this.isModalOpen = true;
  }

  openEditModal(course: CourseModel): void {
    this.isEditMode = true;
    this.selectedCourseId = course._id;
    this.title = course.title;
    this.price = course.price;
    this.instructor = course.instructor;
    this.category = course.category;
    this.lessoncount = course.lessoncount;
    this.studentcount = course.studentcount;
    this.rating = course.rating;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.resetForm();
  }

  resetForm(): void {
    this.title = '';
    this.price = null;
    this.instructor = '';
    this.category = '';
    this.lessoncount = null;
    this.studentcount = null;
    this.rating = null;
  }

  saveCourse(): void {
    if (!this.title || this.price === null || !this.instructor || !this.category || this.lessoncount === null || this.studentcount === null || this.rating === null) {
      this.showFeedback('Please fill out all fields.', 'error');
      return;
    }

    const courseData = {
      title: this.title.trim(),
      price: this.price,
      instructor: this.instructor.trim(),
      category: this.category.trim(),
      lessoncount: this.lessoncount,
      studentcount: this.studentcount,
      rating: this.rating
    };

    if (this.isEditMode && this.selectedCourseId) {
      this.coursesService.updatecourse(this.selectedCourseId, courseData).subscribe({
        next: () => {
          this.showFeedback('Course updated successfully!', 'success');
          this.closeModal();
          this.loadCourses();
        },
        error: (err) => {
          console.error(err);
          const msg = err.error?.message || 'Failed to update course.';
          this.showFeedback(msg, 'error');
        }
      });
    } else {
      this.coursesService.addcourse(courseData).subscribe({
        next: () => {
          this.showFeedback('Course added successfully!', 'success');
          this.closeModal();
          this.loadCourses();
        },
        error: (err) => {
          console.error(err);
          const msg = err.error?.message || 'Failed to add course. Make sure you entered valid fields.';
          this.showFeedback(msg, 'error');
        }
      });
    }
  }

  deleteCourse(id: string): void {
    if (confirm('Are you sure you want to delete this course?')) {
      this.coursesService.deletecourse(id).subscribe({
        next: () => {
          this.showFeedback('Course deleted successfully!', 'success');
          this.loadCourses();
        },
        error: (err) => {
          console.error(err);
          this.showFeedback('Failed to delete course.', 'error');
        }
      });
    }
  }

  restoreCourse(id: string): void {
    this.coursesService.updatecourse(id, { isdeleted: false }).subscribe({
      next: () => {
        this.showFeedback('Course restored successfully!', 'success');
        this.loadCourses();
      },
      error: (err) => {
        console.error(err);
        this.showFeedback('Failed to restore course.', 'error');
      }
    });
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
