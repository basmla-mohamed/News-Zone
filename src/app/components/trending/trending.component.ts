import { Component, inject, computed } from '@angular/core';
import { NewsInfoComponent } from '../news-info/news-info.component';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-trending',
  standalone: true,
  imports: [NewsInfoComponent],
  templateUrl: './trending.component.html',
  styleUrl: './trending.component.scss',
})
export class TrendingComponent {
  newsService = inject(NewsService);

  trendingNews = computed(() => this.newsService.news.value().articles.slice(0, 10));
}
