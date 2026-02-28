import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingComponent } from './pages/landing/landing.component';
import { LucideAngularModule, Zap, Activity, CreditCard, Bell, CheckCircle,ChevronLeft ,Database, User, ShieldCheck,Check } from 'lucide-angular';
import { LoginComponent } from './pages/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ComplaintComponent } from './pages/complaint/complaint.component';
import { ViewBillComponent } from './pages/view-bill/view-bill.component';
import { ComplaintStatusComponent } from './pages/complaint-status/complaint-status.component';
import { FormsModule } from '@angular/forms';
import { PaymentComponent } from './pages/payment/payment.component';
@NgModule({
  declarations: [
    AppComponent,
    LandingComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    ComplaintComponent,
    ViewBillComponent,
    ComplaintStatusComponent,
    PaymentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LucideAngularModule.pick({ Zap, Activity, CreditCard, Bell, CheckCircle,ChevronLeft ,Database,
  User,
  ShieldCheck,Check}),
   
    ReactiveFormsModule,
     FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
