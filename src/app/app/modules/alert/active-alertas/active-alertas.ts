import { Component, OnInit } from '@angular/core';
import { AlertaService, Alerta } from '../services/alerta.service';

@Component({
  selector: 'app-active-alertas',
  templateUrl: './active-alertas.component.html',
  styleUrls: ['./active-alertas.component.css']
})
export class ActiveAlertasComponent implements OnInit {
  alertas: Alerta[] = [];
  cargando = false;

  constructor(private alertaService: AlertaService) {}

  ngOnInit(): void {
    this.cargarAlertasActivas();
  }

  cargarAlertasActivas(): void {
    this.cargando = true;
    this.alertaService.getAlertas('active').subscribe({
      next: (data) => {
        this.alertas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando alertas activas', err);
        this.cargando = false;
      }
    });
  }
}
