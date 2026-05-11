import { Routes } from '@angular/router';
import { AdminTemplate } from './admin-template/admin-template';
import { NewCustomer } from './new-customer/new-customer';
import { Customers } from './customers/customers';
import { authentificationGuardGuard } from './guards/authentification-guard-guard';
import { authorizationGuardGuard } from './guards/authorization-guard-guard';
import { Login } from './login/login';
import { NotAuthorized } from './not-authorized/not-authorized';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'admin',
    component: AdminTemplate,
    canActivate: [authentificationGuardGuard],
    children: [
      { path: 'customers', component: Customers },
      { path: 'new-customer', component: NewCustomer, canActivate: [authorizationGuardGuard] },
      { path: 'not-authorized', component: NotAuthorized },
    ],
  },
];
