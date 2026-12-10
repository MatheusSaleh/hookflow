import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PoPageModule } from '@po-ui/ng-components';

@Component({
  selector: 'app-not-found',
  imports: [PoPageModule, RouterLink],
  template: `
    <po-page-default p-title="Page not found">
      <p>The page you are looking for does not exist.</p>
      <p class="po-mt-2"><a routerLink="/home">Back to home</a></p>
    </po-page-default>
  `,
})
export class NotFound {}
