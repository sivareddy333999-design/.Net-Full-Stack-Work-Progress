
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';

import { MovieHighlightDirective } from '../../directives/movie-highlight';
import { TrendingMovieDirective } from '../../directives/trending-movie';
import { DiscountPipe } from '../../pipes/discount-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlightDirective,
    TrendingMovieDirective,
    DiscountPipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input() movie!: Movie;

  @Output() bookTicket = new EventEmitter<number>();

  posterError = false;

  onPosterError(): void {
    this.posterError = true;
  }

  bookNow(): void {
    this.bookTicket.emit(this.movie.id);
  }
}
