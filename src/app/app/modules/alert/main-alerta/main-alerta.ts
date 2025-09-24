import { Component, OnInit } from '@angular/core';
import { AlertaService, Alerta } from '../services/alerta.service';

@Component({
  selector: 'app-main-alerta',
  templateUrl: './main-alerta.component.html',
  styleUrls: ['./main-alerta.component.css']
})
export class MainAlertaComponent implements OnInit {
  alertas: Alerta[] = [];
  filtro: string = '';

  constructor(private alertaService: AlertaService) {}

  ngOnInit(): void {
    this.cargarAlertas();
  }

  cargarAlertas(): void {
    this.alertaService.getAlertas(this.filtro).subscribe({
      next: (data) => (this.alertas = data),
      error: (err) => console.error('Error cargando alertas', err)
    });
  }

  aplicarFiltro(status: string): void {
    this.filtro = status;
    this.cargarAlertas();
  }

  resolver(id: number): void {
    this.alertaService.resolverAlerta(id).subscribe(() => this.cargarAlertas());
  }

  eliminar(id: number): void {
    this.alertaService.eliminarAlerta(id).subscribe(() => this.cargarAlertas());
  }
}
