import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable()
export class CartService {
  private readonly CART_KEY = 'cart_items';

  private itemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  items$ = this.itemsSubject.asObservable();

  private loadCart(): CartItem[] {
    const stored = localStorage.getItem(this.CART_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private saveCart(items: CartItem[]): void {
    localStorage.setItem(this.CART_KEY, JSON.stringify(items));
  }

  getItems(): CartItem[] {
    return this.itemsSubject.value;
  }

 addToCart(product: Product, quantity: number = 1): void {
  const items = [...this.itemsSubject.value];
  const idx = items.findIndex(i => i.product.id === product.id);

  if (idx >= 0) {
    const newQty = items[idx].quantity + Math.max(1, quantity);
    items[idx] = { ...items[idx], quantity: newQty };
  } else {
    items.push({ product, quantity: Math.max(1, quantity) });
  }

  this.itemsSubject.next(items);
  this.saveCart(items);
 }
  updateQuantity(productId: number, quantity: number): void {
    const qty = Math.max(1, Number(quantity) || 1);
    const items = this.itemsSubject.value.map(i =>
      i.product.id === productId ? { ...i, quantity: qty } : i
    );
    this.itemsSubject.next(items);
    this.saveCart(items);
  }

  changeQuantity(productId: number, delta: number): void {
    const items = [...this.itemsSubject.value];
    const idx = items.findIndex(i => i.product.id === productId);
    if (idx === -1) return;

    const newQty = Math.max(1, items[idx].quantity + delta);
    items[idx] = { ...items[idx], quantity: newQty };

    this.itemsSubject.next(items);
    this.saveCart(items);
  }



  removeFromCart(productId: number): void {
    const items = this.itemsSubject.value.filter(i => i.product.id !== productId);
    this.itemsSubject.next(items);
    this.saveCart(items);
  }

  clearCart(): void {
    this.itemsSubject.next([]);
    this.saveCart([]);
  }

  getTotal(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
}
