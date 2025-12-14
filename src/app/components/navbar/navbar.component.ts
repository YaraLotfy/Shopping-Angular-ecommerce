import { Component } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
[x: string]: any;
  isLoggedIn = false;
  activeCat: string = 'all';


  constructor(
    private authService: AuthService,
    private cartService: CartService,
    public router: Router,
    private route: ActivatedRoute
  ) {
    this.authService.loggedIn$.subscribe(value => this.isLoggedIn = value);

    this.route.queryParams.subscribe(params => {
      this.activeCat = params['cat'] || 'all';
    });
  }
    setCategory(cat: 'women' | 'men' | 'accessories' | 'electronics' | 'all'): void {
  this.router.navigate(['/products'], { queryParams: { cat } });
 }

 goHome(): void {
  this.router.navigate(['/products'], { queryParams: { cat: 'all' } });
 }

  get cartCount(): number {
    return this.cartService.getItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  get userName(): string | null {
    return this.authService.getUserName();
  }

  logout(): void {
    this.authService.logout();
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}
