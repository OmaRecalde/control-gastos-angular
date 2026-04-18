import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  form = new FormGroup({
    usuario: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });

  mostrarPassword = signal(false);
  error = signal<string | null>(null);
  enviando = signal(false);

  constructor(private auth: AuthService, private router: Router) {}

  togglePassword(): void {
    this.mostrarPassword.update(v => !v);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.enviando.set(true);
    this.error.set(null);

    const { usuario, password } = this.form.value;
    const ok = this.auth.login(usuario ?? '', password ?? '');

    if (ok) {
      this.router.navigate(['/usuarios']);
    } else {
      this.error.set('Credenciales incorrectas. Probá con admin / 1234.');
      this.enviando.set(false);
    }
  }
}
