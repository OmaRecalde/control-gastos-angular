import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list';
import { UserFormComponent } from './components/user-form/user-form';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'usuarios', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'usuarios', component: UserListComponent, canActivate: [authGuard] },
  { path: 'usuarios/nuevo', component: UserFormComponent, canActivate: [authGuard] },
  { path: 'usuarios/editar/:id', component: UserFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'usuarios' },
];
