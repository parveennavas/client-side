import { Component } from '@angular/core';

@Component({
  selector: 'app-view-bill',
  templateUrl: './view-bill.component.html',
  styleUrls: ['./view-bill.component.css']
})
export class ViewBillComponent {

  bill = {
    consumerNumber: '1234567890123',
    billingMonth: 'January 2026',
    units: 452,
    dueDate: 'Feb 05, 2026',
    currentAmount: 135.00,
    arrears: 7.50
  };

  get totalPayable(): number {
    return this.bill.currentAmount + this.bill.arrears;
  }

}