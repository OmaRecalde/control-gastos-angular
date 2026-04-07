// Modelo principal de la app Control de Gastos
export interface Transaccion {
  id: number;
  descripcion: string;
  monto: number;
  tipo: 'Ingreso' | 'Gasto';
  categoria: 'Alimentación' | 'Transporte' | 'Educación' | 'Salario' | 'Otro';
  fecha: string;
}
