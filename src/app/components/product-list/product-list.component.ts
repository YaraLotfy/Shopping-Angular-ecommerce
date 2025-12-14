// import { Component, OnInit } from '@angular/core';
// import { Product, ProductService } from '../../services/product.service';
// import { CartService } from '../../services/cart.service';

// @Component({
//   selector: 'app-product-list',
//   templateUrl: './product-list.component.html',
//   styleUrls: ['./product-list.component.css']
// })
// export class ProductListComponent implements OnInit {
//   products: Product[] = [];
//   loading = false;
//   error: string | null = null;

//   constructor(private productService: ProductService, private cartService: CartService) { }

//   ngOnInit(): void {
//     this.fetchProducts();
//   }

//   fetchProducts(): void {
//     this.loading = true;
//     this.error = null;

//     this.productService.getProducts().subscribe({
//       next: (products) => {
//         this.products = products;
//         this.loading = false;
//       },
//       error: () => {
//         this.error = 'Failed to load products';
//         this.loading = false;
//       }
//     });
//   }

//   addToCart(product: Product): void {
//     this.cartService.addToCart(product);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ActivatedRoute } from '@angular/router';

type AppCategory = 'all' | 'women' | 'men' | 'accessories' | 'electronics';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];

  loading = false;
  error: string | null = null;

  searchTerm = '';
  selectedCategory: AppCategory = 'all';

  // map your menu categories to FakeStore API categories
  private categoryMap: Record<AppCategory, string | null> = {
  all: null,
  women: "women's clothing",
  men: "men's clothing",
  accessories: "jewelery",
  electronics: "electronics"
};


  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // read category from URL: /?cat=women
      this.route.queryParams.subscribe(params => {
    const cat = (params['cat'] as AppCategory) || 'all';
    const allowed: AppCategory[] = ['all', 'women', 'men', 'accessories', 'electronics'];

    this.selectedCategory = allowed.includes(cat) ? cat : 'all';

    this.updateTitle();
    this.fetchProducts();
  });


    
  }
  pageTitle = 'All Products';
  private updateTitle(): void {
    

    switch (this.selectedCategory) {
      case 'women':
        this.pageTitle = 'Women Products';
        break;
      case 'men':
        this.pageTitle = 'Men Products';
        break;
      case 'accessories':
        this.pageTitle = 'Accessories';
        break;
      case 'electronics':
        this.pageTitle = 'Electronics';
        break;
      default:
        this.pageTitle = 'All Products';
    }
  }


  fetchProducts(): void {
    this.loading = true;
    this.error = null;

    const apiCategory = this.categoryMap[this.selectedCategory];

    const request$ = apiCategory
      ? this.productService.getProductsByApiCategory({ apiCategory })
      : this.productService.getProducts();

    request$.subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load products';
        this.loading = false;
      }
    });
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.applyFilters();
  }

  applyFilters(): void {
    const q = this.searchTerm.trim().toLowerCase();

    this.filteredProducts = this.products.filter(p => {
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
  


}
