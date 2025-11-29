import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {UserService} from '../services/user.service';
import {JsonPipe, NgIf} from '@angular/common';

@Component({
  selector: 'app-user-registration',
  imports: [
    ReactiveFormsModule,
    NgIf,
    JsonPipe
  ],
  templateUrl: './user-registration.component.html',
  styleUrl: './user-registration.component.scss'
})
export class UserRegistrationComponent {
  registrationForm!: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;
  submitStatus: 'success' | 'error' | null = null;
  createdUser: any;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      firstname: ['', [Validators.required, Validators.minLength(3)]],
      lastname: ['', [Validators.required, Validators.minLength(3)]],
      address: ['', [Validators.required, Validators.minLength(3)]],
    });
  }


  getErrorMessage(fieldName: string): string {
    const field = this.registrationForm.get(fieldName);

    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Ce champ doit contenir au moins ${minLength} caractères`;
    }

    return '';
  }


  onSubmit(): void {
    if (this.registrationForm.invalid) {
      Object.keys(this.registrationForm.controls).forEach(key => {
        this.registrationForm.get(key)?.markAsTouched();
      });

      return;
    }

    this.isSubmitting = true;
    this.submitStatus = null;

    const userData = {
      firstname: this.registrationForm.value.firstname,
      lastname: this.registrationForm.value.lastname,
      address: this.registrationForm.value.address
    };

    console.log('userData', userData)

    this.userService.createUser(userData).subscribe({
      next: (response) => {
        this.submitStatus = 'success';
        this.registrationForm.reset();
        this.isSubmitting = false;
        this.createdUser = response;
      },
      error: (error) => {
        this.submitStatus = 'error';
        this.isSubmitting = false;
        console.error('Erreur lors de la création de l\'utilisateur:', error);
      }
    });
  }

}
