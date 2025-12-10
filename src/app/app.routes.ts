import { Routes } from '@angular/router';

import { Homepage } from './components/homepage/homepage';
import { Login } from './components/login/login';
import { Profil } from './components/profil/profil';
import { About } from './components/about/about';

export const routes: Routes = [
    {
        path: '',
        component: Homepage
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'profil',
        component: Profil
    },
    {
        path: 'about',
        component: About
    }
];
