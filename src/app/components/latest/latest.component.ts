import { NewsService } from './../../services/news.service';
import { Component, effect, inject } from '@angular/core';
import { NewsListComponent } from './../news-list/news-list.component';
import { FilterComponent } from './../filter/filter.component';

@Component({
  imports: [NewsListComponent, FilterComponent],
  selector: 'app-latest',
  styleUrl: './latest.component.scss',
  templateUrl: './latest.component.html',
})
export class LatestComponent {
  newsService = inject(NewsService);

  constructor() {
    effect(() => {
      console.log(this.newsService.news.value());
    });
  }
}
