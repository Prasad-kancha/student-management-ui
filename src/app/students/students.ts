import { Component, inject, OnInit } from '@angular/core';
import { Student } from '../models/student';
import { StudentService } from '../services/student-service';

import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './students.html',
  styleUrls: ['./students.css'],
})
export class Students implements OnInit {
  students: Student[] = [];
  searchText = '';
  allStudents: Student[] = [];
  selectedCourse = 'All';

  private studentService = inject(StudentService);

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (response) => {
        console.log('Api Response:', response);
        this.allStudents = response.data;
        this.students = [...this.allStudents];
      },

      error: (error) => {
        console.error('Erro loading student:', error);
      },
    });
  }

  searchStudents(): void {
    this.filterStudents();
  }
  filterStudents(): void {
    const search = this.searchText.toLowerCase().trim();

    this.students = this.allStudents.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search);

      const matchesCourse =
        this.selectedCourse === 'All' ||
        student.course.toLowerCase() === this.selectedCourse.toLowerCase();

      return matchesSearch && matchesCourse;
    });
  }

  getStudent(id: number): void {
    this.studentService.getStudentById(id).subscribe({
      next: (response) => {
        console.log('Student:', response.data);
      },

      error: (error) => {
        console.error('Error:', error);
      },
    });
  }
  deleteStudent(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this student?');

    if (!confirmed) {
      return;
    }

    this.studentService.deleteStudent(id).subscribe({
      next: (response) => {
        console.log('Student deleted:', response);

        alert('Student deleted successfully!');

        // Reload students after delete
        this.loadStudents();
      },

      error: (error) => {
        console.error('Error deleting student:', error);

        alert('Failed to delete student.');
      },
    });
  }
}
