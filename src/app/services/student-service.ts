import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse } from '../models/api-response';
import { Student } from '../models/student';
import { StudentRequest } from '../models/StudentRequest';

@Service()
export class StudentService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/students';

  getStudents(): Observable<ApiResponse<Student[]>> {
    return this.http.get<ApiResponse<Student[]>>(this.apiUrl);
  }

  getStudentById(id: number): Observable<ApiResponse<Student>> {
    console.log('GET URL:', `${this.apiUrl}/${id}`);

    return this.http.get<ApiResponse<Student>>(`${this.apiUrl}/${id}`);
  }

  addStudent(student: StudentRequest): Observable<ApiResponse<Student>> {
    return this.http.post<ApiResponse<Student>>(this.apiUrl, student);
  }

  updateStudent(id: number, student: StudentRequest): Observable<ApiResponse<Student>> {
    return this.http.put<ApiResponse<Student>>(`${this.apiUrl}/${id}`, student);
  }

  deleteStudent(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
