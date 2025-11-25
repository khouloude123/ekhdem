import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MaterialsModule } from '../materials.module';

@Component({
  standalone: true,
  selector: 'app-connexion',
  imports: [CommonModule, MaterialsModule],
  templateUrl: './connexion.html',
  styleUrls: ['./connexion.scss'],
})
export class Connexion {
  form: FormGroup;
  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  submit() {
    if (this.form.valid) {
      // For demo purposes, just navigate to the acceuil page
      this.router.navigate(['/acceuil']);
    }
  }

}
