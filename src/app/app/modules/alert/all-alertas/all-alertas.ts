import { Component, OnInit } from '@angular/core';
import { AlertaService, Alerta } from '../../services/alerta.service';

@Component({
  selector: 'app-all-alertas',
  templateUrl: './all-alertas.component.html',
  styleUrls: ['./all-alertas.component.css']
})
export class AllAlertasComponent implements OnInit {
  alertas: Alerta[] = [];

  constructor(private alertaService: AlertaService) {}

  ngOnInit(): void {
    this.cargarCriticasYBajoStock();
  }

  cargarCriticasYBajoStock(): void {
    this.alertaService.getCriticasYBajoStock().subscribe({
      next: (data) => (this.alertas = data),
      error: (err) => console.error('Error cargando alertas críticas y de stock bajo', err)
    });
  }

  resolver(id: number): void {
    this.alertaService.resolverAlerta(id).subscribe(() => this.cargarCriticasYBajoStock());
  }

  eliminar(id: number): void {
    this.alertaService.eliminarAlerta(id).subscribe(() => this.cargarCriticasYBajoStock());
  }
}
