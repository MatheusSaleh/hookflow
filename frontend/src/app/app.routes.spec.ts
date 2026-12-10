import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { Home } from './features/home/home';
import { NotFound } from './features/not-found/not-found';

describe('app routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('should redirect the empty path to /home', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/', Home);

    expect(component).toBeInstanceOf(Home);
    expect(TestBed.inject(Router).url).toBe('/home');
  });

  it('should render the not-found page for unknown paths', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/does-not-exist', NotFound);

    expect(component).toBeInstanceOf(NotFound);
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });
});
