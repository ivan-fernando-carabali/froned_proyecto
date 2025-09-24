

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Alerta {
  id: number;
  date: string;
  alert_type: string;
  status: string;
  product_id: number;
  inventory_id: number;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlertaService {
  private apiUrl = 'http://localhost:8000/api/alerts'; // Cambiar a tu backend

  constructor(private http: HttpClient) {}

  // Listar alertas (opcionalmente filtradas por estado)
  getAlertas(status?: string): Observable<Alerta[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get<Alerta[]>(this.apiUrl, { params });
  }

  // Listar alertas críticas y de stock bajo
  getCriticasYBajoStock(): Observable<Alerta[]> {
    return this.http.get<Alerta[]>(`${this.apiUrl}/critical_low_stock`);
  }

  // Obtener alerta por id
  getAlertaById(id: number): Observable<Alerta> {
    return this.http.get<Alerta>(`${this.apiUrl}/${id}`);
  }

  // Resolver alerta
  resolverAlerta(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/resolve`, {});
  }

  // Eliminar alerta
  eliminarAlerta(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
