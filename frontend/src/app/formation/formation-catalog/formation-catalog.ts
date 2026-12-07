import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FORMATIONS_MOCK } from '../formation.mock';

@Component({
  imports: [DatePipe],
  selector: 'app-formation-catalog',
  styleUrl: './formation-catalog.css',
  templateUrl: './formation-catalog.html',
})
export class FormationCatalog {
  protected readonly formations = FORMATIONS_MOCK;
}
