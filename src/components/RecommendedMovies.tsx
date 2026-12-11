import type { Movie } from "../types";

type Props = {
  movies: Movie[];
  selectMovie: (movie: Movie) => void;
};

export default function RecommendedMovies({ movies, selectMovie }: Props) {
  return (
    <section id="recommend">
      <h3 className="mb-4 border-l-4 border-sky-400 pl-3 text-2xl font-bold">
        Hoon's 추천 영화
      </h3>
      <div className="grid gap-6 sm:grid-cols-3">
        {movies.map((movie) => (
          <article
            key={movie.id}
            onClick={() => selectMovie(movie)}
            className="overflow-hidden rounded-2xl bg-stone-900 transition hover:-translate-y-1"
          >
            <div className="relative flex aspect-[5/3] flex-col justify-end p-5">
              <img
                src={movie.poster}
                alt={movie.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <p className="relative text-2xl font-black text-white drop-shadow">
                {movie.title}
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2">
                <span className="rounded bg-sky-700 px-1.5 py-0.5 text-xs font-bold">
                  {movie.ageRating}
                </span>
                <span className="text-xs font-semibold text-sky-400">
                  {movie.showStatus}
                </span>
              </div>
              <p className="mt-2 text-sm text-stone-400">
                {movie.genre} · {movie.runningTime}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
