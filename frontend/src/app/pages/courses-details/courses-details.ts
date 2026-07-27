import { Component, OnInit, signal } from '@angular/core';
import { CourseModel } from '../../model/course';
import { Courses } from '../../services/courses';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthServices } from '../../services/auth-services';

@Component({
  selector: 'app-courses-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses-details.html',
  styleUrl: './courses-details.css',
})
export class CoursesDetails implements OnInit {
  course = signal<CourseModel | undefined>(undefined);
  isLoading = signal(true);
  isEnrolled = signal(false);
  
  // Feedback toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  // Accordion state
  activeSection = 0;

  constructor(
    private coursesServices: Courses,
    private route: ActivatedRoute,
    private router: Router,
    protected auth: AuthServices
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCourse(id);
      this.checkEnrollment(id);
    }
  }

  loadCourse(id: string): void {
    this.isLoading.set(true);
    this.coursesServices.getcoursebyID(id).subscribe({
      next: (data) => {
        this.course.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  checkEnrollment(courseId: string): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const enrolled = localStorage.getItem('enrolledCourses');
        if (enrolled) {
          const ids = JSON.parse(enrolled) as string[];
          this.isEnrolled.set(ids.includes(courseId));
        }
      }
    } catch (e) {
      console.error('checkEnrollment localStorage error:', e);
    }
  }

  enroll(): void {
    if (!this.auth.isLoggedIn()) {
      this.showFeedback('Please sign in to enroll in courses.', 'error');
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1500);
      return;
    }

    const currentCourse = this.course();
    if (currentCourse?._id) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          const enrolled = localStorage.getItem('enrolledCourses');
          let ids: string[] = [];
          if (enrolled) {
            ids = JSON.parse(enrolled);
          }
          if (!ids.includes(currentCourse._id)) {
            ids.push(currentCourse._id);
            localStorage.setItem('enrolledCourses', JSON.stringify(ids));
          }
          this.isEnrolled.set(true);
          this.showFeedback('Successfully enrolled in this course!', 'success');
        }
      } catch (e) {
        console.error('enroll localStorage error:', e);
        this.showFeedback('Failed to register enrollment.', 'error');
      }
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

  toggleAccordion(index: number): void {
    this.activeSection = this.activeSection === index ? -1 : index;
  }
}