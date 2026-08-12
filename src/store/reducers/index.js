import { movies as allMovies } from '../../data.js';
import { loadFavoriteIds } from '../localStorage.js';
import { TUM_TURLER } from '../../utils/filtrele.js';
import {
  LISTEYE_EKLE,
  LISTEDEN_CIKAR,
  ARAMA_DEGISTI,
  TUR_DEGISTI,
} from '../actions/index.js';

// Kaydedilmiş id'ler data.js ile eşleştiriliyor; artık var olmayan bir film
// kayıtta kalmışsa bu adımda kendiliğinden eleniyor.
const favoriteIds = new Set(loadFavoriteIds());

const initialState = {
  movies: allMovies.filter((movie) => !favoriteIds.has(movie.id)),
  favMovies: allMovies.filter((movie) => favoriteIds.has(movie.id)),
  arama: '',
  tur: TUM_TURLER,
};

// İzleme listesi her değiştiğinde kalan filmleri data.js sırasına göre yeniden
// türetiyoruz; böylece çıkarılan bir film listenin sonuna değil kendi yerine
// geri döner.
function kalanFilmler(favMovies) {
  const favIds = new Set(favMovies.map((movie) => movie.id));
  return allMovies.filter((movie) => !favIds.has(movie.id));
}

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case LISTEYE_EKLE: {
      const eklenenFilm = allMovies.find((movie) => movie.id === action.payload);
      const zatenEkli = state.favMovies.some(
        (movie) => movie.id === action.payload
      );
      if (!eklenenFilm || zatenEkli) return state;

      const favMovies = [...state.favMovies, eklenenFilm];
      return { ...state, favMovies, movies: kalanFilmler(favMovies) };
    }

    case LISTEDEN_CIKAR: {
      const favMovies = state.favMovies.filter(
        (movie) => movie.id !== action.payload
      );
      return { ...state, favMovies, movies: kalanFilmler(favMovies) };
    }

    case ARAMA_DEGISTI:
      return { ...state, arama: action.payload };

    case TUR_DEGISTI:
      return { ...state, tur: action.payload };

    default:
      return state;
  }
}
