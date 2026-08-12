import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { movies as allMovies } from '../data.js';
import { listeyeEkle, listedenCikar } from '../store/actions/index.js';

export default function FilmDetay() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const favMovies = useSelector((store) => store.favMovies);

  // Gezinme arşivin tamamı üzerinden: listeye eklenen film detay sayfasından
  // kaybolmasın, kullanıcı aynı yerde kalıp kararını geri alabilsin.
  const sira = allMovies.findIndex((movie) => String(movie.id) === id);
  const movie = allMovies[sira];

  if (!movie) {
    return (
      <div className="text-center py-16">
        <p className="mb-4">Bu film arşivde bulunamadı.</p>
        <Link to="/" className="text-blue-700 underline">
          Filmlere dön
        </Link>
      </div>
    );
  }

  const onceki = allMovies[sira - 1];
  const sonraki = allMovies[sira + 1];
  const listede = favMovies.some((fav) => fav.id === movie.id);

  return (
    <article>
      <div className="flex flex-col sm:flex-row bg-white shadow-lg items-start">
        <img
          src={movie.posterUrl}
          alt={`${movie.title} afişi`}
          className="w-full sm:w-2/5 sm:max-w-[18rem] block"
        />
        <div className="p-6 sm:p-8 flex flex-col gap-4 text-sm">
          <div>
            <h1 className="text-2xl">{movie.title}</h1>
            <p className="italic text-sm">{movie.genres.join(', ')}</p>
          </div>
          <p>{movie.plot}</p>
          <div className="flex flex-col sm:flex-row">
            <span className="sm:w-1/3 font-bold">Yönetmen</span>
            <span className="flex-1">{movie.director}</span>
          </div>
          <div className="flex flex-col sm:flex-row">
            <span className="sm:w-1/3 font-bold">Oyuncular</span>
            <span className="flex-1">{movie.actors}</span>
          </div>
          <div className="flex text-sm gap-1 justify-end">
            <span className="block px-2 py-1 rounded-md border border-zinc-400">
              {movie.year}
            </span>
            <span className="block px-2 py-1 rounded-md border border-zinc-400">
              {movie.runtime}dk
            </span>
          </div>
        </div>
      </div>

      <nav
        aria-label="Film gezinmesi"
        className="flex flex-wrap gap-3 justify-end py-3"
      >
        {onceki && (
          <Link
            to={`/film/${onceki.id}`}
            className="px-4 py-2 border border-blue-700 text-blue-700 hover:border-blue-500 hover:text-blue-500 transition-colors"
          >
            Önceki
          </Link>
        )}

        {sonraki && (
          <Link
            to={`/film/${sonraki.id}`}
            className="px-4 py-2 border border-blue-700 text-blue-700 hover:border-blue-500 hover:text-blue-500 transition-colors"
          >
            Sıradaki
          </Link>
        )}

        {listede ? (
          <button
            type="button"
            onClick={() => dispatch(listedenCikar(movie.id))}
            className="px-4 py-2 bg-rose-700 hover:bg-rose-600 text-white transition-colors"
          >
            Listemden çıkar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => dispatch(listeyeEkle(movie.id))}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-600 text-white transition-colors"
          >
            Listeme ekle
          </button>
        )}
      </nav>
    </article>
  );
}
