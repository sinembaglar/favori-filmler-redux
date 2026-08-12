import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { listedenCikar } from '../store/actions/index.js';

export default function FavMovie({ movie }) {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-4 p-3 bg-white mb-2 shadow items-center group">
      <img
        src={movie.posterUrl}
        alt=""
        loading="lazy"
        className="w-10 h-14 object-cover shrink-0"
      />

      <div className="flex-1 min-w-0">
        <Link to={`/film/${movie.id}`} className="hover:text-blue-700">
          {movie.title}
        </Link>
        <p className="text-xs text-zinc-500">
          {movie.year} · {movie.genres.join(', ')}
        </p>
      </div>

      <button
        type="button"
        onClick={() => dispatch(listedenCikar(movie.id))}
        aria-label={`${movie.title} filmini listeden çıkar`}
        className="px-3 py-2 text-sm rounded bg-rose-700 hover:bg-rose-600 text-white opacity-60 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
      >
        Çıkar
      </button>
    </div>
  );
}
