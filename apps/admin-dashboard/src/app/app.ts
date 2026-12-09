import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { RegistrationListComponent } from './components/registration-list.component';
import { CompanyDetailComponent } from './components/company-detail.component';
import { AdminStatisticsComponent } from "./components/admin-statistics.component";
import { LoginComponent } from "@jobstream-workspace/shared-ui";

@Component({
  imports: [CommonModule, RouterModule, RegistrationListComponent, CompanyDetailComponent, AdminStatisticsComponent, LoginComponent],
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  selectedRegistrationId = signal<string | null>(null);
  showAdminLayout = true;
  currentUrl = '';

  private router = inject(Router)

  ngOnInit() {
    // Check current route on init
    this.checkRoute(this.router.url);

    // Listen to route changes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.checkRoute(event.urlAfterRedirects);
      });
  }

  private checkRoute(url: string) {
    // Hide admin layout for public registration routes
    this.showAdminLayout = url.startsWith('/admin');
    this.currentUrl = url;
  }

  onRegistrationSelected(id: string | null) {
    this.selectedRegistrationId.set(id);
  }

  onActionCompleted() {
    // Reload the list
    this.selectedRegistrationId.set(null);
    // The list component will reload automatically
  }
}
