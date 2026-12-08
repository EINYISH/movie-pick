import { movies } from "../data/movies";

export default function MovieInfo() {
  const movie = movies[0];

  return (
    <section id="info" className="mt -12 grid gap-10 md:grid-cols-3">
      {/* 포스터 */}
      <div className="relative flex aspect-[2/3] flex-col justify-end overflow-hidden rounded-2xl p-6 ">
        <img
          src={movie.poster}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* 기본 정보 */}
      <div className="flex flex-col justify-center md:col-span-2">
        <dl className="text-xs mt-3 grid grid-cols-2 gap-2 sm:grid-cols-9">
          <div className="rounded-xl bg-sky-500 p-1">
            <dd className="text-center font-bold text-stone-100">
              {movie.genre}
            </dd>
          </div>
          <div className="rounded-xl bg-sky-500 p-1">
            <dd className="text-center font-bold text-stone-100">
              {movie.ageRating}세
            </dd>
          </div>
          <div className="rounded-xl bg-sky-500 p-1">
            <dd className="text-center font-bold text-stone-100">
              {movie.showStatus}
            </dd>
          </div>
        </dl>
        <h2 className="mt-4 text-4xl font-black sm:text-5xl">{movie.title}</h2>
        <p className="mt-6 text-sm text-stone-400">
          감독{" "}
          <span className="font-semibold text-stone-200">{movie.director}</span>
        </p>
      </div>
    </section>
  );
}
