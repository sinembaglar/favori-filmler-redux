const STORAGE_KEY = 'favori-filmler:favorites';

// Filmin tamamını değil sadece id'sini saklıyoruz: kayıt küçük kalır ve
// data.js'teki bir film güncellenirse kullanıcı eski kopyayı görmez.
export function loadFavoriteIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Bozuk JSON ya da localStorage'a erişim kapalı (gizli sekme, tarayıcı izni)
    return [];
  }
}

export function saveFavoriteIds(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Kota dolabilir. Kalıcılığın kaybı uygulamayı durdurmamalı.
  }
}
