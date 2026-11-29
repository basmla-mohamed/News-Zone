import { NoDataComponent } from './../no-data/no-data.component';
import { PaginationComponent } from './../pagination/pagination.component';
import { PlaceholderComponent } from './../placeholder/placeholder.component';
import { NewsInfoComponent } from './../news-info/news-info.component';
import { Component, computed, inject, signal } from '@angular/core';
import { NewsService } from '../../services/news.service';

@Component({
  imports: [NewsInfoComponent, PaginationComponent, PlaceholderComponent, NoDataComponent],
  selector: 'app-news-list',
  styleUrl: './news-list.component.scss',
  templateUrl: './news-list.component.html',
})
export class NewsListComponent {
  newsService = inject(NewsService);

  articles = computed(() => {
    return this.newsService.news.value().articles;
  });

  totalPages = computed(() => {
    return this.newsService.news.value().totalResults;
  });
}
