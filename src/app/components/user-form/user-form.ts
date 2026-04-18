import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TransaccionService } from '../../services/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  transaccionId: number | null = null;
  guardando = signal(false);
  error = signal<string | null>(null);

  constructor(
    private transaccionService: TransaccionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      descripcion: new FormControl('', [Validators.required, Validators.minLength(3)]),
      monto: new FormControl('', [Validators.required]),
      tipo: new FormControl('', [Validators.required]),
      categoria: new FormControl('', [Validators.required]),
      fecha: new FormControl('', [Validators.required]),
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.transaccionId = +id;
      this.cargarTransaccion(this.transaccionId);
    }
  }

  private cargarTransaccion(id: number): void {
    this.transaccionService.getById(id).subscribe({
      next: (t) => {
        this.form.patchValue({
          descripcion: t.descripcion,
          monto: t.monto,
          tipo: t.tipo,
          categoria: t.categoria,
          fecha: t.fecha,
        });
      },
      error: (err: Error) => this.error.set(err.message)
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set(null);
    const data = this.form.value;

    const operacion = this.isEditMode && this.transaccionId
      ? this.transaccionService.update(this.transaccionId, data)
      : this.transaccionService.create(data);

    operacion.subscribe({
      next: () => this.router.navigate(['/usuarios']),
      error: (err: Error) => {
        this.error.set(err.message);
        this.guardando.set(false);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/usuarios']);
  }
}
