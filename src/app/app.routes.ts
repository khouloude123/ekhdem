import { Routes } from '@angular/router';
import { Connexion } from './connexion/connexion';
import { Inscrip } from './inscrip/inscrip';
import { Acceuil } from './acceuil/acceuil';

export const routes: Routes = [
	{ path: '', redirectTo: '/acceuil', pathMatch: 'full' },
	{ path: 'acceuil', component: Acceuil },
	{ path: 'connexion', component: Connexion },
	{ path: 'inscrip', component: Inscrip },
];
