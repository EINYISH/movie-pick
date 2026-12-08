import { movies } from "../data/movies";

export default function RecommendedMovies() {
  return (
    <section id="recommend">
      <h3 className="mb-4 border-l-4 border-sky-400 pl-3 text-2xl font-bold">
        Hoon's 추천 영화
      </h3>
      <div className="grid gap-6 sm:grid-cols-3">
        <article className="overflow-hidden rounded-2xl bg-stone-900 transition hover:-translate-y-1">
          <div className="relative flex aspect-[16/10] flex-col justify-end p-5">
            <img
              src={movies[1].poster}
              alt={movies[1].title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="relative text-2xl font-black text-white drop-shadow">
              {movies[1].title}
            </p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2">
              <span className="rounded bg-sky-700 px-1.5 py-0.5 text-xs font-bold">
                {movies[1].ageRating}
              </span>
              <span className="text-xs font-semibold text-sky-400">
                {movies[1].showStatus}
              </span>
            </div>
            <p className="mt-2 text-sm text-stone-400">{movies[1].genre}</p>
          </div>
        </article>
        <article className="overflow-hidden rounded-2xl bg-stone-900 transition hover:-translate-y-1">
          <div className="relative flex aspect-[16/10] flex-col justify-end p-5">
            <img
              src={movies[2].poster}
              alt={movies[2].title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="relative text-2xl font-black text-white drop-shadow">
              {movies[2].title}
            </p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2">
              <span className="rounded bg-sky-700 px-1.5 py-0.5 text-xs font-bold">
                {movies[2].ageRating}
              </span>
              <span className="text-xs font-semibold text-sky-400">
                {movies[2].showStatus}
              </span>
            </div>
            <p className="mt-2 text-sm text-stone-400">{movies[2].genre}</p>
          </div>
        </article>
        <article className="overflow-hidden rounded-2xl bg-stone-900 transition hover:-translate-y-1">
          <div className="relative flex aspect-[16/10] flex-col justify-end p-5">
            <img
              src={movies[3].poster}
              alt={movies[3].title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="relative text-2xl font-black text-white drop-shadow">
              {movies[3].title}
            </p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2">
              <span className="rounded bg-red-700 px-1.5 py-0.5 text-xs font-bold">
                {movies[3].ageRating}
              </span>
              <span className="text-xs font-semibold text-sky-400">
                {movies[3].showStatus}
              </span>
            </div>
            <p className="mt-2 text-sm text-stone-400">{movies[3].genre}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
