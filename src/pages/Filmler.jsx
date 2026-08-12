import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import MovieCard from '../components/MovieCard.jsx';
import Filtreler from '../components/Filtreler.jsx';
import { filtrele } from '../utils/filtrele.js';

export default function Filmler() {
  const movies = useSelector((store) => store.movies);
  const arama = useSelector((store) => store.arama);
  const tur = useSelector((store) => store.tur);

  // useSelector içinde filtreleyip yeni dizi döndürmek her store değişiminde
  // yeni referans üretir ve gereksiz render'a yol açar; hesabı burada yapıyoruz.
  const filtrelenmisFilmler = useMemo(
    () => filtrele(movies, arama, tur),
    [movies, arama, tur]
  );

  return (
    <>
      <h1 className="sr-only">Filmler</h1>
      <Filtreler />

      {movies.length === 0 && (
        <p className="text-center py-16">Eklenecek yeni film bulunamadı...</p>
      )}

      {movies.length > 0 && filtrelenmisFilmler.length === 0 && (
        <p className="text-center py-16">
          Aramanla eşleşen film yok. Filtreleri değiştirmeyi dene.
        </p>
      )}

      {filtrelenmisFilmler.length > 0 && (
        <>
          {/* Filtre sonucu görsel olarak listeden anlaşılıyor; ekran okuyucuya
              ise değişimi ayrıca duyurmak gerekiyor. */}
          <p aria-live="polite" className="text-sm text-zinc-500 mb-4">
            {filtrelenmisFilmler.length} film listeleniyor
          </p>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 list-none p-0">
            {filtrelenmisFilmler.map((movie) => (
              <li key={movie.id}>
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
