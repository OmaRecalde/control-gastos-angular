import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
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
  transacciones: Transaccion[] = [];

  constructor(private transaccionService: TransaccionService) {}

  ngOnInit(): void {
    this.loadTransacciones();
  }

  loadTransacciones(): void {
    this.transacciones = this.transaccionService.getAll();
  }

  deleteTransaccion(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta transacción?')) {
      this.transaccionService.delete(id);
      this.loadTransacciones();
    }
  }
}