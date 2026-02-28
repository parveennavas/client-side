import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ComplaintComponent } from './pages/complaint/complaint.component';
import { ViewBillComponent } from './pages/view-bill/view-bill.component';
import { ComplaintStatusComponent } from './pages/complaint-status/complaint-status.component';
import { PaymentComponent } from './pages/payment/payment.component';


const routes: Routes = [
  { path: '', component: LandingComponent },
   { path: 'login', component: LoginComponent },
   { path: 'register', component: RegisterComponent },
     { path: 'dashboard', component: DashboardComponent },
     { path: 'complaint', component: ComplaintComponent },
      { path: 'view-bill', component: ViewBillComponent },
   { path: 'complaint-status', component: ComplaintStatusComponent },
   { path: 'payment', component: PaymentComponent }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
