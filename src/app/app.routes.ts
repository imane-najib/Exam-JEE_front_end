import { Routes } from '@angular/router';
import { AdminTemplate } from './admin-template/admin-template';
import { NewCustomer } from './new-customer/new-customer';
import { Customers } from './customers/customers';

export const routes: Routes = [
  {
    path: 'admin',
    component: AdminTemplate,

    children: [

      { path: 'customers', component: Customers },
      { path: 'new-customer', component: NewCustomer},
    ],
  },
];
