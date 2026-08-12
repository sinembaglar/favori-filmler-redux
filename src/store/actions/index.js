// action types
export const LISTEYE_EKLE = 'LISTEYE_EKLE';
export const LISTEDEN_CIKAR = 'LISTEDEN_CIKAR';

// action creators
export function listeyeEkle(id) {
  return { type: LISTEYE_EKLE, payload: id };
}

export function listedenCikar(id) {
  return { type: LISTEDEN_CIKAR, payload: id };
}
