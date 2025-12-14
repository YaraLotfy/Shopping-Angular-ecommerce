import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  name = '';
  address = '';
  city = '';
  submitted = false;

  constructor(private cartService: CartService) {}

  get total(): number {
    return this.cartService.getTotal();
  }

  submit(): void {
    if (!this.name || !this.address || !this.city) {
      return;
    }
    this.submitted = true;
    this.cartService.clearCart();
  }
}
