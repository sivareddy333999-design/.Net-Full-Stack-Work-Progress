
export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;

  image: {
    medium: string | null;
    original: string | null;
  } | null;

  summary: string | null;
}
