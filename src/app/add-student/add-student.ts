import { Component, inject, OnInit } from '@angular/core';
import { StudentService } from '../services/student-service';
import { FormsModule } from '@angular/forms';
import { StudentRequest } from '../models/StudentRequest';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent implements OnInit {
  private studentService = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  studentId: number | null = null;

  isEditMode = false;

  student: StudentRequest = {
    name: '',
    course: '',
    age: 0,
  };

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    console.log('URL ID:', id);

    if (id) {
      this.studentId = Number(id);
      this.isEditMode = true;

      console.log('Edit mode. Student ID:', this.studentId);

      this.loadStudent(this.studentId);
    }
  }
  loadStudent(id: number): void {
    console.log('Calling GET student:', id);

    this.studentService.getStudentById(id).subscribe({
      next: (response) => {
        console.log('Student loaded:', response);

        this.student = {
          name: response.data.name,
          course: response.data.course,
          age: response.data.age,
        };
        console.log('Form student data:', this.student);
      },

      error: (error) => {
        console.error('Error loading student:', error);

        alert('Student not found');
      },
    });
  }

  addStudent(): void {
    if (this.isEditMode && this.studentId !== null) {
      this.updateStudent();
    } else {
      this.createStudent();
    }
  }

  createStudent(): void {
    this.studentService.addStudent(this.student).subscribe({
      next: (response) => {
        console.log('Student added:', response);

        alert('Student added successfully!');

        this.router.navigate(['/students']);
      },
      error: (error) => {
        console.error('Error adding student:', error);

        alert('Failed to add student.');
      },
    });
  }

  updateStudent(): void {
    if (this.studentId === null) {
      return;
    }
    this.studentService.updateStudent(this.studentId, this.student).subscribe({
      next: (response) => {
        console.log('Student updated:', response);

        alert('Student updated successfully!');

        this.router.navigate(['/students']);
      },
      error: (error) => {
        console.error('Error updating student:', error);

        alert('Failed to update student.');
      },
    });
  }
  cancel(): void {
    this.router.navigate(['/students']);
  }
}
