
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { ShowCard } from '../../components/show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [
    FormsModule,
    ShowCard
  ],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit {

  private showService = inject(ShowService);

  allShows: Show[] = [];
  filteredShows: Show[] = [];

  searchText = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedStatus = '';
  selectedRating = '';

  loading = false;
  errorMessage = '';

  languages: string[] = [];
  genres: string[] = [];

  ngOnInit(): void {
    this.loadShows();
  }

  // Get all shows from API
  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({

      next: (data) => {

        this.allShows = data;
        this.filteredShows = data;

        this.getFilterOptions();

        this.loading = false;

      },

      error: () => {

        this.errorMessage =
          'Unable to load TV shows. Please try again.';

        this.loading = false;

      }

    });

  }

  // Get available languages and genres
  getFilterOptions(): void {

    this.languages = [
      ...new Set(
        this.allShows
          .map(show => show.language)
          .filter((language): language is string => !!language)
      )
    ];

    this.genres = [
      ...new Set(
        this.allShows.flatMap(show => show.genres || [])
      )
    ];

  }

  // Search shows using TVmaze API
  searchShows(): void {

    const searchValue = this.searchText.trim();

    if (!searchValue) {
      this.filteredShows = this.allShows;
      this.applyFilters();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(searchValue).subscribe({

      next: (data) => {

        this.filteredShows = data;
        this.loading = false;

        this.applyFilters();

      },

      error: () => {

        this.errorMessage = 'Search failed. Please try again.';
        this.filteredShows = [];
        this.loading = false;

      }

    });

  }

  // Apply language, genre, rating and status filters
  applyFilters(): void {

    let result = this.searchText.trim()
      ? [...this.filteredShows]
      : [...this.allShows];

    if (this.selectedLanguage) {

      result = result.filter(show =>
        show.language === this.selectedLanguage
      );

    }

    if (this.selectedGenre) {

      result = result.filter(show =>
        show.genres?.includes(this.selectedGenre)
      );

    }

    if (this.selectedStatus) {

      result = result.filter(show =>
        show.status === this.selectedStatus
      );

    }

    if (this.selectedRating) {

      const minimumRating = Number(this.selectedRating);

      result = result.filter(show =>
        show.rating?.average !== null &&
        show.rating?.average !== undefined &&
        show.rating.average >= minimumRating
      );

    }

    this.filteredShows = result;

  }

  // Clear all search and filter values
  clearFilters(): void {

    this.searchText = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedStatus = '';
    this.selectedRating = '';

    this.filteredShows = this.allShows;

  }

}
