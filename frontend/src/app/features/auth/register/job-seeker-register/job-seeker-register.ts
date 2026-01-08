import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmSelectImports } from '@spartan-ng/helm/select';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmError, HlmFormField } from '@spartan-ng/helm/form-field';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { RouterLink } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-job-seeker-register',
  imports: [BrnSelectImports, HlmCardImports, HlmError, HlmFormField, HlmLabelImports, HlmInputImports, HlmButtonImports, HlmSelectImports, HlmRadioGroupImports, HlmCheckboxImports, ReactiveFormsModule, RouterLink],
  templateUrl: './job-seeker-register.html'
})
export class JobSeekerRegister {
  signupForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.signupForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      skill: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log('Form Submitted:', this.signupForm.value);
      // Integrate with your backend service here
    }
  }
}
