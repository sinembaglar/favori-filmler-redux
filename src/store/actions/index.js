// action types
export const LISTEYE_EKLE = 'LISTEYE_EKLE';
export const LISTEDEN_CIKAR = 'LISTEDEN_CIKAR';
export const ARAMA_DEGISTI = 'ARAMA_DEGISTI';
export const TUR_DEGISTI = 'TUR_DEGISTI';

// action creators
export function listeyeEkle(id) {
  return { type: LISTEYE_EKLE, payload: id };
}

export function listedenCikar(id) {
  return { type: LISTEDEN_CIKAR, payload: id };
}

export function aramaDegisti(metin) {
  return { type: ARAMA_DEGISTI, payload: metin };
}

export function turDegisti(tur) {
  return { type: TUR_DEGISTI, payload: tur };
}
