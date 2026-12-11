import type { Movie } from "../types";
import { average } from "../utils/movie";

type Props = {
  movie: Movie;
};

export default function ReviewList({ movie }: Props) {
  return (
    <section id="reviews">
      <h3 className="mb-4 border-l-4 border-sky-400 pl-3 text-2xl font-bold">
        관객 리뷰
        <small className="text-sky-500 px-3">
          평균 {Math.round(average(movie.reviews) * 10) / 10}
        </small>
      </h3>
      <div className="grid gap-2 items-center justify-between">
        {movie.reviews.map((review) => (
          <article className="space-y-4" key={review.id}>
            <div className="rounded-2xl bg-stone-900 p-5 px-">
              <p className="font-bold">{review.name}</p>
              <p className="text-sm text-sky-400">
                {"★".repeat(review.score)}
                <span className="text-stone-600">
                  {"★".repeat(5 - review.score)}
                </span>
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-300">
                {review.contents}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
