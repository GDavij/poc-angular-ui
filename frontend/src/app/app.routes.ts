import { Routes } from '@angular/router';
import { AuthComponent } from './layouts/auth/auth.component';

export const routes: Routes = [
    {
        path: '',
        component: AuthComponent,
        children: [
            {
                path: 'members/edit/:id',
                loadComponent: () => import('./features/members/edit/edit.component').then(m => m.EditComponent)
            },
            {
                path: 'members/new',
                loadComponent: () => import('./features/members/edit/edit.component').then(m => m.EditComponent)
            },
            {
                path: 'members',
                loadComponent: () => import('./features/members/members.component').then(m => m.MembersComponent)
            },
        ]
    }
];
