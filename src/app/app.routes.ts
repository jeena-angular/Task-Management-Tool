import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Tasks } from './tasks/tasks';

export const routes: Routes = [
      { path: '', component: Login },  
      { path: 'tasks', component: Tasks }, 
      { path: 'login', component: Login },
];

