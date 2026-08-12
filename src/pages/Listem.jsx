import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import FavMovie from '../components/FavMovie.jsx';

export default function Listem() {
  const favMovies = useSelector((store) => store.favMovies);

  if (favMovies.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="mb-4">İzleme listen henüz boş.</p>
        <Link to="/" className="text-blue-700 underline">
          Filmlere göz at
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-xl mb-4">İzleme listem ({favMovies.length})</h1>
      <ul className="list-none p-0">
        {favMovies.map((movie) => (
          <li key={movie.id}>
            <FavMovie movie={movie} />
          </li>
        ))}
      </ul>
    </>
  );
}
