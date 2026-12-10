import { Component, OnInit, inject, signal } from '@angular/core';
import { PoPageModule, PoTagModule, PoTagType, PoWidgetModule } from '@po-ui/ng-components';

import { GreetingService } from '../../core/greeting.service';

type ApiStatus = 'checking' | 'online' | 'offline';

@Component({
  selector: 'app-home',
  imports: [PoPageModule, PoWidgetModule, PoTagModule],
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly greetingService = inject(GreetingService);

  protected readonly status = signal<ApiStatus>('checking');
  protected readonly message = signal<string | null>(null);

  protected readonly statusLabels: Record<ApiStatus, string> = {
    checking: 'Checking...',
    online: 'Online',
    offline: 'Offline',
  };

  protected readonly statusTypes: Record<ApiStatus, PoTagType> = {
    checking: PoTagType.Info,
    online: PoTagType.Success,
    offline: PoTagType.Danger,
  };

  ngOnInit(): void {
    this.checkApi();
  }

  protected checkApi(): void {
    this.status.set('checking');
    this.greetingService.getGreeting().subscribe({
      next: (greeting) => {
        this.message.set(greeting.message);
        this.status.set('online');
      },
      error: () => {
        this.message.set(null);
        this.status.set('offline');
      },
    });
  }
}
