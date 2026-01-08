import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmError, HlmFormField } from '@spartan-ng/helm/form-field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';
import { HlmSelectImports } from '@spartan-ng/helm/select';
import { HlmSeparatorImports } from '@spartan-ng/helm/separator';
import { HlmTextareaImports } from '@spartan-ng/helm/textarea';


@Component({
  selector: 'app-recruiter-register',
  imports: [BrnSelectImports, HlmCardImports, HlmError, HlmFormField, HlmLabelImports, HlmInputImports, HlmButtonImports, HlmSelectImports, HlmSeparatorImports, HlmRadioGroupImports, HlmTextareaImports, HlmCheckboxImports, ReactiveFormsModule, RouterLink],
  templateUrl: './recruiter-register.html'
})
export class RecruiterRegister {
  signupForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.signupForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],

      companyName: ['', Validators.required],
      yearEstablished: ['', [Validators.required, Validators.min(1800)]],
      numEmployees: ['', [Validators.required, Validators.min(1)]],
      companyAddress: ['', Validators.required],
      companyDetail: ['', Validators.required],
      companyType: ['', Validators.required],

      contactName: ['', Validators.required],
      designation: ['', Validators.required],
      contactEmail: ['', [Validators.required, Validators.email]],
      contactMobile: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]],
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log('Form Submitted:', this.signupForm.value);
      // Integrate with your backend service here
    }
  }
}
