import { movies as allMovies } from '../data.js';

export const TUM_TURLER = 'Tüm türler';

// Tür listesini elle tutmak yerine veriden türetiyoruz: data.js'e yeni bir tür
// eklendiğinde filtre kendiliğinden güncellenir.
export const turler = [
  TUM_TURLER,
  ...Array.from(new Set(allMovies.flatMap((movie) => movie.genres))).sort(
    (a, b) => a.localeCompare(b, 'tr')
  ),
];

export function filtrele(movies, arama, tur) {
  // Türkçe'de "I" harfinin küçüğü "ı"dır; locale vermezsek "Işık" araması
  // "ışık" ile eşleşmez.
  const aranan = arama.trim().toLocaleLowerCase('tr');

  return movies.filter((movie) => {
    const turUyuyor = tur === TUM_TURLER || movie.genres.includes(tur);
    const aramaUyuyor =
      aranan === '' || movie.title.toLocaleLowerCase('tr').includes(aranan);

    return turUyuyor && aramaUyuyor;
  });
}
