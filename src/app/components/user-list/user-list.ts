import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { TransaccionService } from '../../services/user';
import { Transaccion } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent implements OnInit {
  transacciones = signal<Transaccion[]>([]);
  cargando = signal(false);
  error = signal<string | null>(null);

  modalVisible = signal(false);
  idPendienteEliminar = signal<number | null>(null);

  totalIngresos = computed(() =>
    this.transacciones()
      .filter(t => t.tipo === 'Ingreso')
      .reduce((sum, t) => sum + Number(t.monto), 0)
  );

  totalGastos = computed(() =>
    this.transacciones()
      .filter(t => t.tipo === 'Gasto')
      .reduce((sum, t) => sum + Number(t.monto), 0)
  );

  balance = computed(() => this.totalIngresos() - this.totalGastos());

  cantidad = computed(() => this.transacciones().length);

  constructor(private transaccionService: TransaccionService) {}

  ngOnInit(): void {
    this.loadTransacciones();
  }

  loadTransacciones(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.transaccionService.getAll().subscribe({
      next: (data) => {
        this.transacciones.set(data);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }

  pedirConfirmacion(id: number): void {
    this.idPendienteEliminar.set(id);
    this.modalVisible.set(true);
  }

  cancelarEliminar(): void {
    this.modalVisible.set(false);
    this.idPendienteEliminar.set(null);
  }

  confirmarEliminar(): void {
    const id = this.idPendienteEliminar();
    if (id === null) return;

    this.modalVisible.set(false);
    this.idPendienteEliminar.set(null);

    this.transaccionService.delete(id).pipe(
      switchMap(() => this.transaccionService.getAll())
    ).subscribe({
      next: (data) => this.transacciones.set(data),
      error: (err: Error) => this.error.set(err.message)
    });
  }

  formatMonto(valor: number): string {
    return new Intl.NumberFormat('es-AR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valor);
  }

  formatFecha(fecha: string): string {
    if (!fecha) return '';
    const d = new Date(fecha);
    if (isNaN(d.getTime())) return fecha;
    return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}
