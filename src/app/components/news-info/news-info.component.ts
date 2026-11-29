import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [CommonModule, AsyncPipe],
  selector: 'app-news-info',
  styleUrl: './news-info.component.scss',
  templateUrl: './news-info.component.html',
})
export class NewsInfoComponent {
  info = input.required<any>();
}
