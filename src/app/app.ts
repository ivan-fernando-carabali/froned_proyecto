import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './componentes/index/navbar/navbar';
import { IndexMain } from './componentes/index/index-main/index-main';
import { Footer } from './componentes/index/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,IndexMain,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ang_SMART_INVENTORY');
}
