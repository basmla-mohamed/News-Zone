import { TrendingComponent } from './components/trending/trending.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { NewsInfoComponent } from './components/news-info/news-info.component';
import { NewsListComponent } from './components/news-list/news-list.component';
import { FilterComponent } from './components/filter/filter.component';
import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { LatestComponent } from './components/latest/latest.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HomeComponent,
    LatestComponent,
    FilterComponent,
    NewsListComponent,
    NewsInfoComponent,
    PaginationComponent,
    TrendingComponent,
  ],
  host: {
    '(window:scroll)': 'up()',
  },
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('news-zone'); //????????

  showButton = signal(false);

  up() {
    this.showButton.set(window.scrollY > 300);
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
