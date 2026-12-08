import { movies } from "../data/movies";

export default function ReviewList() {
  const reviews = movies[0].reviews;

  return (
    <section id="reviews">
      <h3 className="mb-4 border-l-4 border-sky-400 pl-3 text-2xl font-bold">
        관람객 리뷰
      </h3>

      <div className="space-y-4">
        <article className="rounded-2xl bg-stone-900 p-5">
          <div className="flex items-center justify-between">
            <p className="font-bold">{reviews[0].name}</p>
            <p className="text-sm text-sky-400">
              {"★".repeat(reviews[0].score)}
              <span className="text-stone-600">
                {"★".repeat(5 - reviews[0].score)}
              </span>
            </p>
          </div>
          <p className="mt-3 text-sm leading-6 text-stone-300">
            {reviews[0].content}
          </p>
        </article>
        <article className="rounded-2xl bg-stone-900 p-5">
          <div className="flex items-center justify-between">
            <p className="font-bold">{reviews[1].name}</p>
            <p className="text-sm text-sky-400">
              {"★".repeat(reviews[1].score)}
              <span className="text-stone-600">
                {"★".repeat(5 - reviews[1].score)}
              </span>
            </p>
          </div>
          <p className="mt-3 text-sm leading-6 text-stone-300">
            {reviews[1].content}
          </p>
        </article>
        <article className="rounded-2xl bg-stone-900 p-5">
          <div className="flex items-center justify-between">
            <p className="font-bold">{reviews[2].name}</p>
            <p className="text-sm text-sky-400">
              {"★".repeat(reviews[2].score)}
              <span className="text-stone-600">
                {"★".repeat(5 - reviews[2].score)}
              </span>
            </p>
          </div>
          <p className="mt-3 text-sm leading-6 text-stone-300">
            {reviews[2].content}
          </p>
        </article>
      </div>
    </section>
  );
}
