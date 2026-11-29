import { NewsService } from './../../services/news.service';
import { Component, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-filter',
  styleUrl: './filter.component.scss',
  templateUrl: './filter.component.html',
})
export class FilterComponent {
  newsService = inject(NewsService);

  fireForm(e: Event, category: HTMLSelectElement, search: HTMLInputElement) {
    e.preventDefault();
    this.newsService.filterData(category.value, search.value);
    this.newsService.currentPage.set(1);
  }
}
