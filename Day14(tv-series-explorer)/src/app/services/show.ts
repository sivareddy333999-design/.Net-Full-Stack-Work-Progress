
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Show } from '../models/show.model';
import { Episode } from '../models/episode.model';


@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private http = inject(HttpClient);

  private apiUrl = 'https://api.tvmaze.com';

  // Get all TV shows
  getAllShows(): Observable<Show[]> {

    return this.http.get<Show[]>(
      `${this.apiUrl}/shows?page=0`
    );

  }

  // Get show details using ID
  getShowById(id: number): Observable<Show> {

    return this.http.get<Show>(
      `${this.apiUrl}/shows/${id}`
    );

  }

  // Search TV shows by name
  searchShows(name: string): Observable<Show[]> {

    return this.http.get<any[]>(
      `${this.apiUrl}/search/shows`,
      {
        params: { q: name }
      }
    ).pipe(
      map(results => results.map(item => item.show))
    );

  }

  // Get episodes using show ID
  getEpisodesByShowId(id: number): Observable<Episode[]> {

    return this.http.get<Episode[]>(
      `${this.apiUrl}/shows/${id}/episodes`
    );

  }

}
