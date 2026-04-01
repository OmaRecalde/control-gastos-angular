import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TransaccionService } from '../../services/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  transaccionId: number | null = null;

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
      const t = this.transaccionService.getById(this.transaccionId);
      if (t) {
        this.form.patchValue({
          descripcion: t.descripcion,
          monto: t.monto,
          tipo: t.tipo,
          categoria: t.categoria,
          fecha: t.fecha,
        });
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = this.form.value;

    if (this.isEditMode && this.transaccionId) {
      this.transaccionService.update(this.transaccionId, data);
    } else {
      this.transaccionService.create(data);
    }

    this.router.navigate(['/usuarios']);
  }

  onCancel(): void {
    this.router.navigate(['/usuarios']);
  }
}