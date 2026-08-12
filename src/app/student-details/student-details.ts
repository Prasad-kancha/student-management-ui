import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { StudentService } from '../services/student-service';
import { Student } from '../models/student';

@Component({
  selector: 'app-student-details',
  standalone: true,
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails implements OnInit {
  private studentService = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  student: Student | null = null;

  isLoading = false;

  errorMessage = '';

  ngOnInit(): void {
    console.log('Student Details component loaded');

    const id = this.route.snapshot.paramMap.get('id');

    console.log('Student Details ID:', id);

    if (id === null) {
      this.errorMessage = 'Student ID not found in URL.';

      return;
    }

    const studentId = Number(id);

    if (isNaN(studentId)) {
      this.errorMessage = 'Invalid student ID.';

      return;
    }

    this.loadStudent(studentId);
  }

  loadStudent(id: number): void {
    console.log('Calling GET BY ID:', id);

    this.isLoading = true;

    this.studentService.getStudentById(id).subscribe({
      next: (response) => {
        console.log('Student Details API Response:', response);

        this.student = response.data;

        this.isLoading = false;
      },

      error: (error) => {
        console.error('Student Details API Error:', error);

        this.isLoading = false;

        this.errorMessage = 'Student not found.';
      },
    });
  }

  editStudent(): void {
    if (this.student) {
      this.router.navigate(['/add-student', this.student.id]);
    }
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }
}
