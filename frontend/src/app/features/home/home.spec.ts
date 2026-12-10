import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  const text = () => (fixture.nativeElement as HTMLElement).textContent ?? '';

  it('should render a PO UI page with the welcome title', () => {
    httpMock.expectOne('/api/hello').flush({ message: 'ok' });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('po-page-default')).not.toBeNull();
    expect(element.querySelector('po-widget')).not.toBeNull();
    expect(text()).toContain('Welcome to Hookflow');
  });

  it('should show the backend greeting when the API is online', () => {
    httpMock.expectOne('/api/hello').flush({ message: 'Hello from Hookflow' });
    fixture.detectChanges();

    expect(text()).toContain('Online');
    expect(text()).toContain('Hello from Hookflow');
  });

  it('should show an offline hint when the API call fails', () => {
    httpMock
      .expectOne('/api/hello')
      .flush('down', { status: 504, statusText: 'Gateway Timeout' });
    fixture.detectChanges();

    expect(text()).toContain('Offline');
    expect(text()).toContain('could not be reached');
  });
});
