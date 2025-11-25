import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MaterialsModule } from '../materials.module';

@Component({
  standalone: true,
  selector: 'app-inscrip',
  imports: [CommonModule, MaterialsModule],
  templateUrl: './inscrip.html',
  styleUrls: ['./inscrip.scss'],
})
export class Inscrip {
  form: FormGroup;
  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  submit() {
    if (this.form.valid) {
      // For demo: route to connexion on registration
      this.router.navigate(['/connexion']);
    }
  }

}
