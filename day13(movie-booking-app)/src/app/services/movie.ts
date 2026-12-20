
import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';
import { moviesData } from '../data/movies-data';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  movies: Movie[] = moviesData;

  constructor() { }

  // Get all movies
  getMovies(): Movie[] {
    return this.movies;
  }

  // Filter movies by language
  getMoviesByLanguage(language: string): Movie[] {

    if (language === 'All') {
      return this.movies;
    }

    return this.movies.filter(movie =>
      movie.language === language
    );
  }

  // Filter movies by status
  getMoviesByStatus(status: string): Movie[] {

    if (status === 'All') {
      return this.movies;
    }

    return this.movies.filter(movie =>
      movie.status === status
    );
  }

  // Book movie ticket
  bookTicket(movieId: number): boolean {

    const selectedMovie = this.movies.find(movie =>
      movie.id === movieId
    );

    if (!selectedMovie) {
      return false;
    }

    if (
      selectedMovie.status !== 'Now Showing' ||
      selectedMovie.availableSeats <= 0
    ) {
      return false;
    }

    selectedMovie.availableSeats--;

    // Update status when all seats are booked
    if (selectedMovie.availableSeats === 0) {
      selectedMovie.status = 'Housefull';
    }

    return true;
  }

}
