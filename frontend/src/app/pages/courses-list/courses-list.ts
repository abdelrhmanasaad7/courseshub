import { Component, OnInit, signal } from '@angular/core';
import { Courses } from '../../services/courses';
import { CommonModule } from '@angular/common';
import { CourseModel } from '../../model/course';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-courses-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css',
})
export class CoursesList implements OnInit {
  allCourses: CourseModel[] = [];
  filteredCourses = signal<CourseModel[]>([]);
  
  // Filters state
  searchTitle = '';
  selectedCategory = 'All';
  sortBy = 'default';
  
  categories: string[] = ['All', 'Frontend', 'Backend', 'Database', 'UI/UX'];
  isLoading = signal(true);

  constructor(
    private coursesServices: Courses,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchTitle = params['title'] || '';
      this.selectedCategory = params['category'] || 'All';
      this.sortBy = params['sort'] || 'default';
      this.loadCourses();
    });
  }

  loadCourses(): void {
    this.isLoading.set(true);
    this.coursesServices.getcourses().subscribe({
      next: (data) => {
        this.allCourses = data;
        this.applyFilters();
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  applyFilters(): void {
    let result = [...this.allCourses];

    // Filter by title
    if (this.searchTitle.trim()) {
      const term = this.searchTitle.toLowerCase().trim();
      result = result.filter(c => c.title.toLowerCase().includes(term));
    }

    // Filter by category
    if (this.selectedCategory !== 'All') {
      result = result.filter(c => c.category.trim().toLowerCase() === this.selectedCategory.trim().toLowerCase());
    }

    // Sorting
    if (this.sortBy === 'price-low') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (this.sortBy === 'price-high') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (this.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (this.sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    this.filteredCourses.set(result);
  }

  onFilterChange(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        title: this.searchTitle || null,
        category: this.selectedCategory === 'All' ? null : this.selectedCategory,
        sort: this.sortBy === 'default' ? null : this.sortBy
      },
      queryParamsHandling: 'merge'
    });
  }

  clearFilters(): void {
    this.searchTitle = '';
    this.selectedCategory = 'All';
    this.sortBy = 'default';
    this.onFilterChange();
  }
}


