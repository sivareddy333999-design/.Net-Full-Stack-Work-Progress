import { DatePipe } from '@angular/common';

import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Episode } from '../../models/episode.model';
import { ShowService } from '../../services/show';

import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    FormsModule,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class Episodes implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  episodes: Episode[] = [];
  filteredEpisodes: Episode[] = [];

  showId = 0;

  selectedSeason = '';

  seasons: number[] = [];

  loading = false;
  errorMessage = '';

  ngOnInit(): void {

    this.showId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!Number.isInteger(this.showId) || this.showId <= 0) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.loadEpisodes();

  }

  // Fetch episodes from API
  loadEpisodes(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService
      .getEpisodesByShowId(this.showId)
      .subscribe({

        next: (data) => {

          this.episodes = data;

          this.filteredEpisodes = data;

          // Get unique season numbers
          this.seasons = [
            ...new Set(data.map(episode => episode.season))
          ].sort((a, b) => a - b);

          this.loading = false;

        },

        error: () => {

          this.errorMessage =
            'Unable to load episodes. Please try again.';

          this.loading = false;

        }

      });

  }

  // Filter episodes by season
  filterBySeason(): void {

    if (!this.selectedSeason) {

      this.filteredEpisodes = this.episodes;

      return;

    }

    const seasonNumber = Number(this.selectedSeason);

    this.filteredEpisodes = this.episodes.filter(
      episode => episode.season === seasonNumber
    );

  }

}
