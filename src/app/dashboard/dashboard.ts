import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { StudentService } from '../services/student-service';
import { Student } from '../models/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private studentService = inject(StudentService);

  private cdr = inject(ChangeDetectorRef);

  students: Student[] = [];

  totalStudents: number = 0;

  activeStudents: number = 0;

  totalCourses: number = 0;

  errorMessage = '';

  isLoading = false;

  courseCounts: {
    course: string;
    count: number;
  }[] = [];

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.isLoading = true;

    this.studentService.getStudents().subscribe({
      next: (response) => {
        this.students = response.data;

        this.totalStudents = this.students.length;

        this.activeStudents = this.students.length;

        const courses = this.students.map((student) => student.course);

        this.totalCourses = new Set(courses).size;

        const courseMap = new Map<string, number>();

        this.students.forEach((student) => {
          const currentCount = courseMap.get(student.course) ?? 0;

          courseMap.set(student.course, currentCount + 1);
        });

        this.courseCounts = Array.from(courseMap.entries()).map(([course, count]) => ({
          course,
          count,
        }));

        this.isLoading = false;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Dashboard API Error:', error);

        this.isLoading = false;
        this.errorMessage = 'Unable to load student data. Please try again.';

        this.cdr.detectChanges();
      },
    });
  }
}
