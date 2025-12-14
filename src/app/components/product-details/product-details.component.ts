import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
   quantity = 1;
  product!: Product;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.fetchProduct(id);
  }

  fetchProduct(id: number): void {
    this.loading = true;

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.error = 'Product not found';
        this.loading = false;
      }
    });
  }
    increaseQty(): void {
    this.quantity++;
    }

    decreaseQty(): void {
    this.quantity = Math.max(1, this.quantity - 1);
    }

  addToCart(): void {
    this.cartService.addToCart(this.product, this.quantity);
  }
}
