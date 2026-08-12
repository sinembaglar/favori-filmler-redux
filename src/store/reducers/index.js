import { movies as allMovies } from '../../data.js';
import { loadFavoriteIds } from '../localStorage.js';
import {
  SONRAKI_FILM,
  ONCEKI_FILM,
  LISTEYE_EKLE,
  LISTEDEN_CIKAR,
} from '../actions/index.js';

// Kaydedilmiş id'ler data.js ile eşleştiriliyor; artık var olmayan bir film
// kayıtta kalmışsa bu adımda kendiliğinden eleniyor.
const favoriteIds = new Set(loadFavoriteIds());

const initialState = {
  movies: allMovies.filter((movie) => !favoriteIds.has(movie.id)),
  sira: 0,
  favMovies: allMovies.filter((movie) => favoriteIds.has(movie.id)),
};

// İzlenecekler listesi her değiştiğinde kalan filmleri data.js sırasına göre
// yeniden türetiyoruz; böylece çıkarılan bir film listenin sonuna değil,
// kendi yerine geri döner.
function kalanFilmler(favMovies) {
  const favIds = new Set(favMovies.map((movie) => movie.id));
  return allMovies.filter((movie) => !favIds.has(movie.id));
}

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case SONRAKI_FILM:
      return { ...state, sira: state.sira + 1 };

    case ONCEKI_FILM:
      return { ...state, sira: state.sira - 1 };

    case LISTEYE_EKLE: {
      const eklenenFilm = state.movies[state.sira];
      if (!eklenenFilm) return state;

      const favMovies = [...state.favMovies, eklenenFilm];
      const kalanlar = kalanFilmler(favMovies);

      return {
        ...state,
        favMovies,
        movies: kalanlar,
        // Liste kısaldığı için sira taşabilir; son geçerli indekse sabitle.
        sira: Math.max(0, Math.min(state.sira, kalanlar.length - 1)),
      };
    }

    case LISTEDEN_CIKAR: {
      const favMovies = state.favMovies.filter(
        (movie) => movie.id !== action.payload
      );

      return { ...state, favMovies, movies: kalanFilmler(favMovies) };
    }

    default:
      return state;
  }
}
