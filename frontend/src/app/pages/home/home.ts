import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Courses } from '../../services/courses';
import { CourseModel } from '../../model/course';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  searchQuery = '';
  featuredCourses = signal<CourseModel[]>([]);
  isLoading = signal(true);

  constructor(
    private coursesService: Courses,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadFeaturedCourses();
  }

  loadFeaturedCourses() {
    this.isLoading.set(true);
    this.coursesService.getcourses().subscribe({
      next: (data) => {
        const sorted = [...data]
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 3);
        this.featuredCourses.set(sorted);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/courses'], { queryParams: { title: this.searchQuery.trim() } });
    }
  }
}
