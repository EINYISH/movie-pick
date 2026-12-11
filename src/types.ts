export type Genre = "SF" | "Romance" | "Horror" | "Mystery";

export type AgeRating = "All" | "12" | "15" | "20";

export type ShowStatus = "상영중" | "상영종료" | "재개봉";

export type LoadStatus = "loading" | "success" | "error";

export type ViewMode = "list" | "detail";

export type CastMember = {
  id: number;
  name: string;
  character: string;
  image: string;
};

export type Review = {
  id: number;
  name: string;
  score: number;
  contents: string;
};

export type ReviewInput = Omit<Review, "id">;

export type Movie = {
  id: number;
  poster: string;
  title: string;
  genre: Genre;
  ageRating: AgeRating;
  showStatus: ShowStatus;
  release: number;
  runningTime: string;
  director: string;
  casting: CastMember[];
  synopsis: string;
  reviews: Review[];
};
