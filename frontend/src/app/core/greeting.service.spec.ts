import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { GreetingService } from './greeting.service';

describe('GreetingService', () => {
  let service: GreetingService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(GreetingService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should GET the greeting through the /api prefix', () => {
    let received: string | undefined;
    service.getGreeting().subscribe((greeting) => (received = greeting.message));

    const req = httpMock.expectOne('/api/hello');
    expect(req.request.method).toBe('GET');
    req.flush({ message: 'Hello from Hookflow' });

    expect(received).toBe('Hello from Hookflow');
  });
});
