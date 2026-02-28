import { Component, OnInit } from '@angular/core';

interface Complaint {
  ref: string;
  type: string;
  category: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-complaint-status',
  templateUrl: './complaint-status.component.html',
  styleUrls: ['./complaint-status.component.css']
})
export class ComplaintStatusComponent implements OnInit {

  searchText: string = '';
  searchResult: string = '';
  searchFound: boolean = false;

  dummyData: Complaint[] = [
    { ref: "VX-10293", type: "Billing", category: "Wrong Bill", date: "20/01/2026", status: "Resolved" },
    { ref: "VX-11405", type: "Voltage", category: "Fluctuation", date: "21/01/2026", status: "In Progress" },
    { ref: "VX-09821", type: "Pole", category: "Broken Pole", date: "18/01/2026", status: "Pending" }
  ];

  allComplaints: Complaint[] = [];

  ngOnInit(): void {
    const userData = JSON.parse(localStorage.getItem('allComplaints') || '[]');
    this.allComplaints = [...userData, ...this.dummyData];
  }

  searchComplaint() {
    const input = this.searchText.trim().toUpperCase();

    const found = this.allComplaints.find(c =>
      c.ref.toUpperCase() === input
    );

    if (found) {
      this.searchResult = `Update: Complaint ${found.ref} is currently "${found.status}"`;
      this.searchFound = true;
    } else {
      this.searchResult = 'Reference Number not found in our records.';
      this.searchFound = false;
    }
  }

  getStatusClass(status: string): string {
    if (status === 'Resolved') {
      return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    }
    if (status === 'Pending') {
      return 'text-red-500 bg-red-500/10 border-red-500/20';
    }
    return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
  }

}