import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

function App() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Header />
      <main className="mx-auto max-w-6xl space-y-14 px-6 py-10">
        <MovieInfo />
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-14 lg:col-span-2">
            <Synopsis />
            <CastList />
          </div>
          <ReviewList />
        </div>
        <RecommendedMovies />
      </main>
    </div>
  );
}

export default App;
