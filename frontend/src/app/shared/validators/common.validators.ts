import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export class CommonValidators {
  // ===============================
  // NAME VALIDATORS
  // ===============================

  /**
   * Validates full name
   * - Only letters, spaces, hyphens, and apostrophes
   * - At least 2 words (first name and last name)
   */
  static fullName(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const value = control.value.trim();
      const nameRegex = /^[a-zA-Z\s'-]+$/;

      // Check valid characters
      if (!nameRegex.test(value)) {
        return { invalidName: { message: 'Name can only contain letters, spaces, hyphens, and apostrophes' } };
      }

      // Check for at least 2 words (first and last name)
      const words = value.split(/\s+/).filter((word: string) => word.length > 0);
      if (words.length < 2) {
        return { invalidName: { message: 'Please enter both first and last name' } };
      }

      // Check minimum length for each word
      const hasShortWord = words.some((word: string) => word.length < 2);
      if (hasShortWord) {
        return { invalidName: { message: 'Each name must be at least 2 characters' } };
      }

      return null;
    };
  }


  // ===============================
  // PHONE VALIDATORS
  // ===============================

  /**
   * Bangladesh phone number validator
   * Accepts: 01XXX-XXXXXX
   */
  static phoneNumberBD(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const cleanPhone = control.value.replace(/[\s-]/g, '');
      const phoneRegex = /^(?:\+880|880|0)?1[3-9]\d{8}$/;
      const isValid = phoneRegex.test(cleanPhone);

      return isValid ? null : {
        invalidPhone: {
          message: 'Please enter a valid Bangladesh phone number',
          pattern: '+880 1XXX-XXXXXX'
        }
      };
    };
  }

  // ===============================
  // PASSWORD VALIDATORS
  // ===============================

  /**
   * Strong password validator
   * - At least 8 characters
   * - Must contain uppercase, lowercase, number, and special character
   */
  static passwordStrength(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const password = control.value;
      const errors: any = {};

      // Check length
      if (password.length < 8) {
        errors.minLength = true;
      }

      // Check uppercase
      if (!/[A-Z]/.test(password)) {
        errors.missingUppercase = true;
      }

      // Check lowercase
      if (!/[a-z]/.test(password)) {
        errors.missingLowercase = true;
      }

      // Check number
      if (!/[0-9]/.test(password)) {
        errors.missingNumber = true;
      }

      // Check special character
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.missingSpecialChar = true;
      }

      return Object.keys(errors).length > 0 ? {
        weakPassword: {
          message: 'Password must contain uppercase, lowercase, number, and special character',
          ...errors
        }
      } : null;
    };
  }

  /**
   * Password match validator (for confirm password)
   * Use at form level, not control level
   */
  static passwordMatch(passwordField: string = 'password', confirmPasswordField: string = 'confirmPassword'): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const password = formGroup.get(passwordField)?.value;
      const confirmPassword = formGroup.get(confirmPasswordField)?.value;

      if (!password || !confirmPassword) {
        return null;
      }

      return password === confirmPassword ? null : {
        passwordMismatch: {
          message: 'Passwords do not match',
          fields: [passwordField, confirmPasswordField]
        }
      };
    };
  }
}