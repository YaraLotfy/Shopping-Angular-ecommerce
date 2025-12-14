// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./auth.css']
// })
// export class RegisterComponent {
//   name = '';
//   email = '';
//   password = '';
//   confirmPassword = '';
//   error: string | null = null;

//   constructor(private authService: AuthService, private router: Router) {}

//   submit(): void {
//     this.error = null;

//     if (this.password !== this.confirmPassword) {
//       this.error = 'Passwords do not match';
//       return;
//     }

//       this.authService.register(this.name, this.email, this.password).subscribe(() => {
//       this.router.navigate(['/products']);
//     });

//   }
// }
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./auth.css']
})
export class RegisterComponent {
  form: FormGroup;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*/)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });
  }

  passwordsMatch(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, password } = this.form.value;

    this.authService.register(name, email, password).subscribe(() => {
      this.router.navigate(['/products']);
    });
  }
      showPassword = false;
    showConfirmPassword = false;

    togglePassword(): void {
      this.showPassword = !this.showPassword;
    }

    toggleConfirmPassword(): void {
      this.showConfirmPassword = !this.showConfirmPassword;
    }

}
