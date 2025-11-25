import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MaterialsModule } from '../materials.module';

@Component({
  standalone: true,
  selector: 'app-acceuil',
  imports: [CommonModule, MaterialsModule],
  templateUrl: './acceuil.html',
  styleUrl: './acceuil.scss',
})
export class Acceuil {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = [
    { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
    { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
    { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  ];
  tasks = [
    { title: 'Valider la demande #453', due: new Date() },
    { title: 'Revue du projet Alpha', due: new Date(Date.now() + 86400000) },
    { title: 'Mise à jour des utilisateurs', due: new Date(Date.now() + 2 * 86400000) },
  ];

  stats = { requests: 120, users: 38, projects: 6 };

  constructor(private router: Router) {}

  logout() {
    // Simple demo: navigate to connexion route
    this.router.navigate(['/connexion']);
  }

}
