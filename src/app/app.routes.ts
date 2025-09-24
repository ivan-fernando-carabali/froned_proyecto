// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { DashboardComponent } from './layout/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: 'products',
        loadChildren: () => import('./modules/product/product.module').then(m => m.ProductModule)
      },
      {
        path: 'alerts',
        loadChildren: () => import('./modules/alert/alert.module').then(m => m.AlertModule)
      },
      {
        path: 'suppliers',
        loadChildren: () => import('./modules/supplier/supplier.module').then(m => m.SupplierModule)
      },
      {
        path: 'movements',
        loadChildren: () => import('./modules/movement/movement.module').then(m => m.MovementModule)
      },
      {
        path: 'reports',
        loadChildren: () => import('./modules/report/report.module').then(m => m.ReportModule)
      },
      { path: '', redirectTo: 'products', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
