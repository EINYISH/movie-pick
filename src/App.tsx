import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import MovieList from "./components/MovieList";
import { useEffect, useState } from "react";
import type { Movie } from "./types";
import type { ViewMode } from "./types";
// import type { SubmitEvent } from "react";

function App() {
  const [remoteMovies, setRemoteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/movies.json", { cache: "no-store" });
        if (!res.ok) throw new Error(`영화 요청 실패 (${res.status})`);
        const data: Movie[] = await res.json();
        setRemoteMovies(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "알 수 없는 오류");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function selectMovie(movie: Movie) {
    setSelectedId(movie.id);
    setViewMode("detail");
  }

  if (loading) {
    return <p> 불러오는 중...</p>;
  }
  if (error) {
    return <p> {error} </p>;
  }

  if (viewMode === "list")
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100">
        <Header goToList={() => setViewMode("list")} />
        <MovieList movies={remoteMovies} selectMovie={selectMovie} />
      </div>
    );

  const selectedMovie = remoteMovies.find((movie) => movie.id === selectedId);

  if (!selectedMovie) return <p>영화를 찾을 수 없습니다.</p>;

  const recommendList: Movie[] = remoteMovies.filter(
    (movie) => movie.id !== selectedMovie.id,
  );

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Header goToList={() => setViewMode("list")} />
      <main className="mx-auto max-w-6xl space-y-14 px-6 py-10">
        <MovieInfo movie={selectedMovie} goToList={() => setViewMode("list")} />
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-14 lg:col-span-2">
            <Synopsis movie={selectedMovie} />
            <CastList movie={selectedMovie} />
          </div>
          <ReviewList movie={selectedMovie} />
        </div>
        <RecommendedMovies movies={recommendList} selectMovie={selectMovie} />
      </main>
    </div>
  );
}

export default App;
