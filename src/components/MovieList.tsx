import type { Movie } from "../types";
import { average } from "../utils/movie";

type Props = {
  movies: Movie[];
  selectMovie: (movie: Movie) => void;
};

export default function MovieList({ movies, selectMovie }: Props) {
  return (
    <section id="movieList">
      <div className="grid gap-10 md:grid-cols-4 m-10 ">
        {movies.map((movie) => (
          <div
            className="bg-sky-500 rounded-2xl overflow-hidden transition hover:-translate-y-1"
            key={movie.id}
            onClick={() => selectMovie(movie)}
          >
            <img src={movie.poster} alt={movie.title} />
            <div className="py-4">
              <p className="m-1 px-3 text-2xl font-bold text">{movie.title}</p>
              <dl className="flex gap-2 px-4 text-xs font-bold">
                <div className="rounded-lg bg-sky-700 px-2 py-1 text-center text-sky-100">
                  {movie.ageRating}세
                </div>
                <div className="rounded-lg bg-sky-700 px-2 py-1 text-center text-sky-100">
                  {movie.showStatus}
                </div>
              </dl>
              <p className="text-sky-100 text-lg font-bold px-4 py-3">
                ★ {Math.round(average(movie.reviews) * 10) / 10}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
