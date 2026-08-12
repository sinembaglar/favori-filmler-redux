import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { listeyeEkle } from '../store/actions/index.js';

export default function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <article className="bg-white shadow-sm hover:shadow-lg transition-shadow flex flex-col h-full">
      <Link
        to={`/film/${movie.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden"
      >
        <img
          src={movie.posterUrl}
          alt=""
          loading="lazy"
          className="w-full aspect-[2/3] object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>

      <div className="p-3 flex flex-col gap-3 flex-1">
        <div className="flex-1">
          <h3 className="leading-tight">
            <Link
              to={`/film/${movie.id}`}
              className="hover:text-blue-700 focus-visible:text-blue-700"
            >
              {movie.title}
            </Link>
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {movie.year} · {movie.genres.join(', ')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => dispatch(listeyeEkle(movie.id))}
          className="w-full px-3 py-2 text-sm bg-blue-700 hover:bg-blue-600 text-white transition-colors"
        >
          Listeme ekle
        </button>
      </div>
    </article>
  );
}
