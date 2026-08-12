import { movies } from '../../data.js';
import {
  SONRAKI_FILM,
  ONCEKI_FILM,
  LISTEYE_EKLE,
  LISTEDEN_CIKAR,
} from '../actions/index.js';

const initialState = {
  movies: movies,
  sira: 0,
  favMovies: [],
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case SONRAKI_FILM:
      return { ...state, sira: state.sira + 1 };

    case ONCEKI_FILM:
      return { ...state, sira: state.sira - 1 };

    case LISTEYE_EKLE: {
      const eklenenFilm = state.movies[state.sira];
      const kalanFilmler = state.movies.filter((m) => m.id !== eklenenFilm.id);

      return {
        ...state,
        favMovies: [...state.favMovies, eklenenFilm],
        movies: kalanFilmler,
        sira: Math.max(0, Math.min(state.sira, kalanFilmler.length - 1)),
      };
    }

    case LISTEDEN_CIKAR: {
      const cikarilanFilm = state.favMovies.find((m) => m.id === action.payload);

      return {
        ...state,
        favMovies: state.favMovies.filter((m) => m.id !== action.payload),
        movies: [...state.movies, cikarilanFilm],
      };
    }

    default:
      return state;
  }
}
