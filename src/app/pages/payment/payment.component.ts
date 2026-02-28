import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {

  amount = 142.50;

  constructor(private fb: FormBuilder, private router: Router) {}

  paymentForm = this.fb.group({
    holder: ['', [
      Validators.required,
      Validators.pattern(/^[A-Za-z ]{3,}$/)
    ]],
    cardNo: ['', [
      Validators.required,
      Validators.pattern(/^\d{16}$/)
    ]],
    expiry: ['', [
      Validators.required,
      Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)
    ]],
    cvv: ['', [
      Validators.required,
      Validators.pattern(/^\d{3}$/)
    ]]
  });

  get f() {
    return this.paymentForm.controls;
  }

  /* Auto Format Card Number */
  formatCard() {
    let value = this.f.cardNo.value || '';
    value = value.replace(/\D/g, '').slice(0, 16);
    this.f.cardNo.setValue(value, { emitEvent: false });
  }

  /* Auto Format Expiry */
  formatExpiry() {
    let value = this.f.expiry.value || '';
    value = value.replace(/\D/g, '').slice(0, 4);
    if (value.length >= 3) {
      value = value.slice(0, 2) + '/' + value.slice(2);
    }
    this.f.expiry.setValue(value, { emitEvent: false });
  }

  submit() {

    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    const [mm, yy] = this.f.expiry.value!.split('/');
    const year = Number(`20${yy}`);
const month = Number(mm) - 1; // Month is 0-based (0 = Jan)

const expDate = new Date(year, month);
    const now = new Date();

    if (expDate <= now) {
      alert("Card has expired.");
      return;
    }

    /* Generate Receipt */
    const receiptContent =
      `VoltX Payment Receipt\n\nAmount: ₹${this.amount}\nStatus: Paid\nDate: ${new Date().toLocaleDateString()}`;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'VoltX_Receipt.txt';
    a.click();

    alert("Transaction Successful!");

    this.router.navigate(['/dashboard']);
  }

}