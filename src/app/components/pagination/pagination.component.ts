import { Component, computed, inject, input, signal } from '@angular/core';
import { NewsService } from '../../services/news.service';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.component.scss',
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {
  newsService = inject(NewsService);

  totalPages = input.required<number>(); //get data from parent

  currentPage = this.newsService.currentPage; //current page=1 by default

  //computed is lazy loaded => don't work without i call it
  indicators = computed<any[]>(() => {
    let results = [];

    let pages = Math.ceil(this.totalPages() / 9);

    for (let i = 1; i <= pages; i++) {
      results.push({
        page: i,
        isActive: this.currentPage() == i,
      });
    }

    return results;
  });
}
