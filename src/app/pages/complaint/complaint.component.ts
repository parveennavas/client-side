import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-complaint',
  templateUrl: './complaint.component.html',
  styleUrls: ['./complaint.component.css']
})
export class ComplaintComponent {
  categories: string[] = [];
  
  // Data mapping for dynamic dropdowns
  data: any = {
    Billing: ["Wrong Bill", "High Amount", "Payment Not Updated"],
    Voltage: ["Low Voltage", "High Voltage", "Fluctuation"],
    Disruption: ["Power Cut", "Frequent Trips", "Phase Outage"],
    StreetLight: ["Not Working", "Damaged", "Always On"],
    Pole: ["Leaning Pole", "Broken Pole", "Sparking Wires"]
  };

  complaintForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.complaintForm = this.fb.group({
      type: ['', Validators.required],
      category: ['', Validators.required],
      contact: ['', [Validators.required, Validators.minLength(3)]],
      landmark: ['', Validators.required],
      consumer: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      problem: ['', [Validators.required]],
      address: ['', Validators.required]
    });
  }

  loadCategory() {
    const selectedType = this.complaintForm.get('type')?.value;
    this.categories = this.data[selectedType] || [];
    this.complaintForm.patchValue({ category: '' }); // Reset category if type changes
  }

  submitForm() {
    if (this.complaintForm.valid) {
      const randomId = Math.floor(10000 + Math.random() * 90000);
      const refNo = `VX-${randomId}`;

      const complaintData = {
        ref: refNo,
        type: this.complaintForm.value.type,
        category: this.complaintForm.value.category,
        date: new Date().toLocaleDateString('en-GB'),
        status: "Pending Review",
        description: this.complaintForm.value.problem
      };

      // Persistence Logic
      const existing = JSON.parse(localStorage.getItem("allComplaints") || "[]");
      existing.unshift(complaintData);
      localStorage.setItem("allComplaints", JSON.stringify(existing));

      alert(`Success! Reference ID: ${refNo}`);
      this.router.navigate(['/complaint-status']);
    } else {
      this.complaintForm.markAllAsTouched();
    }
  }
}