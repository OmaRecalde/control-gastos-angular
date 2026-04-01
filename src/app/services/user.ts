import { Injectable } from '@angular/core';
import { Transaccion } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class TransaccionService {

  private transacciones: Transaccion[] = [
    { id: 1, descripcion: 'Salario mensual', monto: 500, tipo: 'Ingreso', categoria: 'Salario', fecha: '2026-03-01' },
    { id: 2, descripcion: 'Almuerzo', monto: 3.50, tipo: 'Gasto', categoria: 'Alimentación', fecha: '2026-03-15' },
    { id: 3, descripcion: 'Bus universitario', monto: 0.30, tipo: 'Gasto', categoria: 'Transporte', fecha: '2026-03-20' },
    { id: 4, descripcion: 'Libros', monto: 25, tipo: 'Gasto', categoria: 'Educación', fecha: '2026-03-22' },
    { id: 5, descripcion: 'Freelance web', monto: 150, tipo: 'Ingreso', categoria: 'Otro', fecha: '2026-03-28' },
  ];

  private nextId = 6;

  getAll(): Transaccion[] {
    return [...this.transacciones];
  }

  getById(id: number): Transaccion | undefined {
    return this.transacciones.find(t => t.id === id);
  }

  create(transaccion: Omit<Transaccion, 'id'>): void {
    this.transacciones.push({ ...transaccion, id: this.nextId++ });
  }

  update(id: number, data: Omit<Transaccion, 'id'>): void {
    const index = this.transacciones.findIndex(t => t.id === id);
    if (index !== -1) {
      this.transacciones[index] = { ...data, id };
    }
  }

  delete(id: number): void {
    this.transacciones = this.transacciones.filter(t => t.id !== id);
  }
}