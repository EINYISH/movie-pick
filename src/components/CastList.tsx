import { movies } from "../data/movies";

export default function CastList() {
  const cast = movies[0].casting;

  return (
    <section id="cast">
      <h3 className="mb-4 border-l-4 border-sky-400 pl-3 text-2xl font-bold">
        출연진
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {cast.map((actor) => (
          <article
            key={actor.id}
            className="flex items-center gap-4 rounded-2xl bg-stone-900 p-4"
          >
            <img
              src={actor.image}
              alt={actor.name}
              className="h-14 w-14 shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-white">{actor.name}</p>
              <p className="text-sm text-stone-400">{actor.character} 역</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
