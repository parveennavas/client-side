import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerForm: FormGroup;
  activeSection = 1;
  registrationSuccess = false;
  generatedCustomerId: number | null = null;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      consumer_number: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]],
      customer_type: ['', Validators.required],
      electrical_section: ['', Validators.required],
      address: ['', Validators.required],

      title: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],

      userid: ['', [Validators.required, Validators.minLength(5)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirm_password: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: AbstractControl) {
    const pass = form.get('password')?.value;
    const confirm = form.get('confirm_password')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  toggleSection(section: number) {
    this.activeSection = section;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.generatedCustomerId = Math.floor(100000 + Math.random() * 900000);
      this.registrationSuccess = true;
    }
  }

  resetForm() {
    this.registerForm.reset();
    this.activeSection = 1;
  }
}