import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CourseRequest, CourseResponse } from '../../models/admin.models';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnInit {
  private courseApiUrl = 'http://localhost:8080/api/courses';
  courses: CourseResponse[] = [];

  courseData: CourseRequest = {
    name: '',
    duration: '',
    fee: null,
    trainer: '',
    description: '',
    status: 'Live',
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.http.get<CourseResponse[]>(this.courseApiUrl).subscribe({
      next: (data) => (this.courses = data),
      error: (err) => console.error('Error fetching course list:', err),
    });
  }

  onCreateCourse(): void {
    if (!this.courseData.name.trim()) {
      alert('Please fill out the course name.');
      return;
    }

    this.http.post<CourseResponse>(this.courseApiUrl, this.courseData).subscribe({
      next: () => {
        alert('Course created successfully!');
        this.loadCourses();
        this.resetForm();
      },
      error: (err) => {
        console.error('Error creating new course entry:', err);
        alert('Could not create the course. Please check the backend connection.');
      },
    });
  }

  onDeleteCourse(id: number): void {
    if (confirm('Are you sure you want to delete this course?')) {
      this.http.delete(`${this.courseApiUrl}/${id}`).subscribe({
        next: () => {
          alert('Course deleted.');
          this.loadCourses();
        },
        error: (err) => console.error('Error deleting course item:', err),
      });
    }
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement | null)?.value?.trim() ?? '';
    if (!query) {
      this.loadCourses();
      return;
    }

    this.http.get<CourseResponse[]>(`${this.courseApiUrl}/search?query=${encodeURIComponent(query)}`).subscribe({
      next: (data) => (this.courses = data),
      error: (err) => console.error('Error filtering search matches:', err),
    });
  }

  private resetForm(): void {
    this.courseData = {
      name: '',
      duration: '',
      fee: null,
      trainer: '',
      description: '',
      status: 'Live',
    };
  }
}
