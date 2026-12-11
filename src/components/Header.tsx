type Props = {
  goToList: () => void;
};

export default function Header({ goToList }: Props) {
  return (
    <header className="bg-sky-500">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-extrabold tracking-widest text-stone-100">
          MOVIE PICK
        </h1>
        <nav className=" gap-6 text-sm text-stone-100 sm:flex">
          <button
            onClick={goToList}
            className="rounded-lg px-2 py-1 bg-white text-sky-500 font-bold text-sm hover:bg-sky-600 hover:text-white"
          >
            목록
          </button>
        </nav>
      </div>
    </header>
  );
}
