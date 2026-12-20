
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie';
import { MovieCard } from '../movie-card/movie-card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [
    CommonModule,
    MovieCard,FormsModule
  ],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies implements OnInit {

  movies: Movie[] = [];

  filteredMovies: Movie[] = [];

  selectedLanguage: string = 'All';

  selectedStatus: string = 'All';

  languages: string[] = [
    'English',
    'Telugu',
    'Hindi',
    'Tamil'
  ];

  statuses: string[] = [
    'Now Showing',
    'Coming Soon',
    'Housefull'
  ];

  selectedTiming: string = 'All';

  message: string = '';

  constructor(private movieService: MovieService) { }

  ngOnInit(): void {

    this.movies = this.movieService.getMovies();

    this.filterMovies();

  }

  // Filter movies
  filterMovies(): void {

    this.filteredMovies = this.movies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      const timingMatch =
        this.selectedTiming === 'All' ||
        movie.showTimings.includes(this.selectedTiming);

      return languageMatch && statusMatch && timingMatch;

    });

  }

  // Book ticket
  bookMovie(movieId: number): void {

    const result = this.movieService.bookTicket(movieId);

    if (result) {

      this.message = 'Your movie ticket has been booked successfully!';

    } else {

      this.message = 'Sorry! Tickets are not available.';

    }

    this.filterMovies();

  }

}
