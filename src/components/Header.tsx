export default function Header() {
  return (
    <header className="border-b border-stone-100 bg-sky-500">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-black tracking-widest text-stone-100">
          MOVIE<span className="text-stone-100"> PICK</span>
        </h1>
        <nav className="hidden gap-6 text-sm text-stone-100 sm:flex">
          <a href="#info" className="hover:text-stone-800">
            영화 정보
          </a>
          <a href="#synopsis" className="hover:text-stone-800">
            줄거리
          </a>
          <a href="#cast" className="hover:text-stone-800">
            출연진
          </a>
          <a href="#reviews" className="hover:text-stone-800">
            리뷰
          </a>
          <a href="#recommend" className="hover:text-stone-800">
            추천 영화
          </a>
        </nav>
      </div>
    </header>
  );
}
