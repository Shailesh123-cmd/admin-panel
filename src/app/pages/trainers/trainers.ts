import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CourseResponse, TrainerRequest, TrainerResponse } from '../../models/admin.models';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css',
})
export class Trainers implements OnInit {
  private trainerApiUrl = 'http://localhost:8080/api/trainers';
  private courseApiUrl = 'http://localhost:8080/api/courses';

  trainers: TrainerResponse[] = [];
  courseOptions: string[] = [];

  trainerData: TrainerRequest = {
    trainerName: '',
    email: '',
    expertise: '',
    assignedCourse: '',
    status: 'Active',
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadTrainers();
    this.loadCourseNames();
  }

  loadTrainers(): void {
    this.http.get<TrainerResponse[]>(this.trainerApiUrl).subscribe({
      next: (data) => (this.trainers = data),
      error: (err) => console.error('Error loading trainers profiles:', err),
    });
  }

  loadCourseNames(): void {
    this.http.get<CourseResponse[]>(this.courseApiUrl).subscribe({
      next: (data) => (this.courseOptions = data.map((course) => course.name).filter(Boolean)),
      error: (err) => console.error('Error loading course options:', err),
    });
  }

  onCreateTrainer(): void {
    if (!this.trainerData.trainerName.trim() || !this.trainerData.email.trim()) {
      alert('Please enter the trainer name and email.');
      return;
    }

    this.http.post<TrainerResponse>(this.trainerApiUrl, this.trainerData).subscribe({
      next: () => {
        alert('Trainer registered successfully!');
        this.loadTrainers();
        this.resetForm();
      },
      error: (err) => {
        console.error('Error saving trainer:', err);
        alert('Could not create the trainer. Please check the backend connection.');
      },
    });
  }

  private resetForm(): void {
    this.trainerData = {
      trainerName: '',
      email: '',
      expertise: '',
      assignedCourse: '',
      status: 'Active',
    };
  }
}
