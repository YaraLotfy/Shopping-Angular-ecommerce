// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html'
// })
// export class AppComponent { }
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  isAuthPage = false;

  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      this.isAuthPage =
        this.router.url.includes('/login') ||
        this.router.url.includes('/register');
    });
  }
}
