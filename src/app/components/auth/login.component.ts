// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./auth.css']
// })
// export class LoginComponent {
//   email = '';
//   password = '';
//   error: string | null = null;

//   constructor(private authService: AuthService, private router: Router) {}

//   submit(): void {
//     this.error = null;
//     this.authService.login(this.email, this.password).subscribe(success => {
//       if (success) {
//         this.router.navigate(['/products']);

//       } else {
//         this.error = 'Invalid email or password';
//       }
//     });
//   }
// }
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./auth.css']
})
export class LoginComponent {
  form: FormGroup;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*/)
      ]]
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.value;

    this.authService.login(email, password).subscribe(success => {
      if (success) {
        this.router.navigate(['/products']);
      } else {
        this.error = 'Invalid email or password';
      }
    });
  }
  showPassword = false;

    togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

}
