import { httpResource } from '@angular/common/http';
import { Service, signal } from '@angular/core';

@Service()
export class NewsService {
  currentPage = signal(1);
  search = signal('');
  category = signal('');

  news = httpResource<any>(
    () => ({
      url: 'https://newsapi.org/v2/top-headlines',
      params: {
        country: 'us',
        category: this.category(),
        pageSize: 9,
        q: this.search(),
        page: this.currentPage(),
        apiKey: 'c43924e081b940a6990c15c6b7ef93e8',
      },
    }),
    {
      defaultValue: [],
    },
  );

  nextPage() {
    this.currentPage.update((val) => val + 1);
  }

  previousPage() {
    this.currentPage.update((val) => val - 1);
  }

  filterData(category: string, search: string) {
    this.category.set(category);
    this.search.set(search);
  }
}
