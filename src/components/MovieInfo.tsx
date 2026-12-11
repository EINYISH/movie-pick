import type { Movie } from "../types";
import { average } from "../utils/movie";

type Props = {
  movie: Movie;
  goToList: () => void;
};

export default function MovieInfo({ movie, goToList }: Props) {
  return (
    <section id="info">
      <div>
        <button
          className="bg-sky-500 rounded-lg p-2 font-bold hover:bg-sky-700 px-4"
          onClick={goToList}
        >
          ← 목록으로
        </button>
      </div>

      <div className="mt-5 grid gap-10 md:grid-cols-3">
        {/* 포스터 */}
        <div className="relative flex aspect-[2/3] flex-col justify-end overflow-hidden rounded-2xl p-6 ">
          <img
            src={movie.poster}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* 기본 정보 */}
        <div className="flex flex-col justify-center md:col-span-2 px-3">
          <dl className="text-xs mt-3 grid grid-cols-2 gap-2 sm:grid-cols-9">
            <div className="rounded-xl bg-sky-500 p-1 text-center font-bold text-stone-100">
              {movie.ageRating}세
            </div>
            <div className="rounded-xl bg-sky-500 p-1 text-center font-bold text-stone-100">
              {movie.showStatus}
            </div>
          </dl>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            {movie.title}
          </h2>
          <p className="text-xs mt-3  text-stone-400">
            {movie.release} · {movie.genre} · {movie.runningTime}
          </p>
          <p className="mt-3 text-sm text-stone-400 ">
            감독
            <span className="font-semibold text-stone-200 px-3">
              {movie.director}
            </span>
          </p>
          <div className="mt-2">
            <p className="text-sky-500 text-xl font-bold ">
              ★ {Math.round(average(movie.reviews) * 10) / 10}{" "}
              <small className="text-stone-400 text-sm font-medium">
                / 5 (리뷰 {movie.reviews.length}개)
              </small>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
