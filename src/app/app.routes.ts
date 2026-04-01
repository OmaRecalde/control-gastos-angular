import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list';
import { UserFormComponent } from './components/user-form/user-form';

export const routes: Routes = [
  { path: '', redirectTo: 'usuarios', pathMatch: 'full' },
  { path: 'usuarios', component: UserListComponent },
  { path: 'usuarios/nuevo', component: UserFormComponent },
  { path: 'usuarios/editar/:id', component: UserFormComponent },
];
