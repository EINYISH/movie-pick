export type Genre = "SF" | "Romance" | "Horror" | "Crime";

export type AgeRating = "All" | "12" | "15" | "20";

export type ShowStatus = "상영중" | "상영종료" | "재개봉";

export type CastMember = {
  id: number;
  name: string;
  character: string;
};

export type Review = {
  id: number;
  name: string;
  score: number;
  contents: string;
};

export type Movie = {
  id: number;
  poster: string;
  title: string;
  genre: Genre;
  ageRating: AgeRating;
  showStatus: ShowStatus;
  director: string;
  casting: CastMember;
  review: Review;
};
