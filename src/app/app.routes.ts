import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { AddStudent } from './add-student/add-student';
import { Students } from './students/students';
import { Game } from './game/game';
import { About } from './about/about';
import { StudentDetails } from './student-details/student-details';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
  },
  {
    path: 'students',
    component: Students,
  },
  {
    path: 'add-student',
    component: AddStudent,
  },
  {
    path: 'add-student/:id',
    component: AddStudent,
  },
  {
    path: 'student-details/:id',
    component: StudentDetails,
    title:'Student Details'
  },

  {
    path: 'game',
    component: Game,
  },

  {
    path: 'about',
    component: About,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
