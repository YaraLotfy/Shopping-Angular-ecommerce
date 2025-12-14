import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable()
export class GuestGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean | UrlTree {
    // If already logged in → go to products
    if (this.authService.isLoggedInSync()) {
      return this.router.parseUrl('/products');
    }

    // Otherwise allow access to login/register
    return true;
  }
}
