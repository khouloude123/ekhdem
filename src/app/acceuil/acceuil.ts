import { Component } from '@angular/core';
// Router removed — logout handled by App component
import { CommonModule } from '@angular/common';
import { MaterialsModule } from '../materials.module';

@Component({
  standalone: true,
  selector: 'app-acceuil',
  imports: [CommonModule, MaterialsModule],
  templateUrl: './acceuil.html',
  styleUrls: ['./acceuil.scss'],
})
export class Acceuil {
}
