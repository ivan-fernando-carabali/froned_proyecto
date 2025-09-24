import { Component, OnInit } from '@angular/core';
import { AlertaService, Alerta } from '../services/alerta.service';

@Component({
  selector: 'app-resolved-alertas',
  templateUrl: './resolved-alertas.component.html',
  styleUrls: ['./resolved-alertas.component.css']
})
export class ResolvedAlertasComponent implements OnInit {
  alertas: Alerta[] = [];
  cargando = false;

  constructor(private alertaService: AlertaService) {}

  ngOnInit(): void {
    this.cargarAlertasResueltas();
  }

  cargarAlertasResueltas(): void {
    this.cargando = true;
    this.alertaService.getAlertas('resolved').subscribe({
      next: (data) => {
        this.alertas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando alertas resueltas', err);
        this.cargando = false;
      }
    });
  }
}
