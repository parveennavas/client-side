import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  userName = "John Doe";
  accountNumber = "8829-10293";
  pendingAmount = 142.50;
  monthlyUsage = 482;
  savingsScore = 94;

  bills = [
    { id: '#INV-8822', date: 'Oct 12, 2025', amount: 142.50, status: 'Pending' },
    { id: '#INV-8823', date: 'Aug 12, 2025', amount: 102.50, status: 'Success' }
  ];

  constructor(private router: Router) {}

  goToPayment() {
    this.router.navigate(['/payment']);
  }

}