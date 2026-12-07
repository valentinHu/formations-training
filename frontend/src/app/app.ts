import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Navbar} from './layout/navbar/navbar';
import {Footer} from './layout/footer/footer';
import { FormationCatalog } from './formation/formation-catalog/formation-catalog';

@Component({
  imports: [RouterOutlet, Navbar, Footer, FormationCatalog],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
