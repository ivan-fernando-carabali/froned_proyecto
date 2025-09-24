import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import {  NavbarComponent } from '../navbar/navbar';
import {  SidebarComponent } from '../sidebar/sidebar';
import {  FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NavbarComponent, SidebarComponent, FooterComponent, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {}
