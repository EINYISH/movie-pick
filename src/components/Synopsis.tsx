import type { Movie } from "../types";

// 이 컴포넌트가 받는 props 정의
type Props = {
  // 영화 정보
  movie: Movie;
};

export default function Synopsis({ movie }: Props) {
  return (
    <section id="synopsis">
      <h3 className="mb-4 border-l-4 border-sky-400 pl-3 text-2xl font-bold">
        줄거리
      </h3>
      <p className="rounded-2xl bg-stone-900 p-6 leading-8 text-stone-300">
        {movie.synopsis}
      </p>
    </section>
  );
}
