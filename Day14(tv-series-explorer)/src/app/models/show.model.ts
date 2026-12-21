
export interface Show {
  id: number;
  name: string;

  image: {
    medium: string | null;
    original: string | null;
  } | null;

  language: string | null;
  genres: string[];
  rating: {
    average: number | null;
  } | null;

  runtime: number | null;
  status: string | null;
  premiered: string | null;
  officialSite: string | null;
  summary: string | null;
}
