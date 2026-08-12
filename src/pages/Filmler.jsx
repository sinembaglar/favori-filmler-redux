import { useSelector } from 'react-redux';
import MovieCard from '../components/MovieCard.jsx';

export default function Filmler() {
  const movies = useSelector((store) => store.movies);

  if (movies.length === 0) {
    return (
      <p className="text-center py-16">Eklenecek yeni film bulunamadı...</p>
    );
  }

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 list-none p-0">
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}
