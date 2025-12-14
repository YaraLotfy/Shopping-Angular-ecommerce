import { Component } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  constructor(private cartService: CartService) {}

  get items(): CartItem[] {
    return this.cartService.getItems();
  }

  get total(): number {
    return this.cartService.getTotal();
  }

  remove(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
  }

  clear(): void {
    this.cartService.clearCart();
  }
    updateQty(item: CartItem, value: string): void {
    this.cartService.updateQuantity(item.product.id, Number(value));
  }

  inc(item: CartItem): void {
    this.cartService.changeQuantity(item.product.id, 1);
  }

  dec(item: CartItem): void {
    this.cartService.changeQuantity(item.product.id, -1);
  }
}