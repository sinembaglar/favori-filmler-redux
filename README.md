# 🎬 Favori Filmler Arşivi

Film arşivini gezip beğendiklerini izleme listene ekleyebildiğin bir React uygulaması. Liste tarayıcıda saklanır, sekmeyi kapatıp geri döndüğünde yerinde durur.

**🔗 Canlı demo: [favori-filmler-redux.vercel.app](https://favori-filmler-redux.vercel.app)**

![Favori Filmler Arşivi ana ekranı](docs/ekran-goruntusu.png)

---

## Özellikler

- **Poster ızgarası** — arşivin tamamını tek bakışta gör
- **Detay sayfası** — `/film/:id` adresinde; link paylaşılabilir, tarayıcı geri tuşu doğru çalışır
- **İzleme listesi** — ekle/çıkar, çıkarılan film arşivdeki kendi sırasına geri döner
- **Kalıcılık** — liste `localStorage`'da saklanır, sayfa yenilenince kaybolmaz
- **Arama ve tür filtresi** — başlığa göre ara, türe göre daralt
- **Mobil uyumlu ve klavyeyle kullanılabilir** — içeriğe atlama bağlantısı, görünür odak halkası, `prefers-reduced-motion` desteği

## Kullanılan teknolojiler

| Alan | Seçim |
| --- | --- |
| Arayüz | React 18 |
| Durum yönetimi | Redux + React-Redux |
| Yönlendirme | React Router |
| Stil | Tailwind CSS |
| Derleme | Vite |

## Kurulum

```bash
git clone https://github.com/sinembaglar/favori-filmler-redux.git
cd favori-filmler-redux
npm install
npm run dev
```

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Üretim derlemesini `dist/` klasörüne çıkarır |
| `npm run preview` | Derlenmiş sürümü yerelde sunar |
| `npm run lint` | ESLint kontrolünü çalıştırır |

## Proje yapısı

```
src/
├── components/     # Yeniden kullanılan parçalar (MovieCard, FavMovie, Filtreler)
├── pages/          # Rota karşılıkları (Filmler, FilmDetay, Listem)
├── store/          # Redux: actions, reducers, store, localStorage köprüsü
├── utils/          # Saf yardımcılar (filtreleme, tür listesi)
└── data.js         # Film arşivi
```

## Mimari kararlar

Projede bilinçli olarak verdiğim, tartışmaya açık kararlar:

**Detay sayfası URL'den sürülüyor, store'dan değil.**
Görüntülenen filmi hem Redux'ta bir indeks hem de adres çubuğunda tutmak iki ayrı doğruluk kaynağı yaratır ve ikisi kaçınılmaz olarak birbirinden ayrışır. Kaynağı URL yaptım; karşılığında paylaşılabilir bağlantı ve düzgün çalışan geri tuşu geldi.

**`localStorage`'a filmin tamamı değil sadece `id`'si yazılıyor.**
Kayıt küçük kalıyor ve arşivdeki bir film güncellendiğinde kullanıcı eski kopyayı görmüyor. Artık var olmayan bir `id` kayıtta kalmışsa açılışta kendiliğinden eleniyor.

**Filtre durumu Redux'ta, arama sonucu `useMemo`'da.**
Filtreler store'da çünkü kullanıcı detay sayfasına gidip döndüğünde aramasını kaybetmemeli. Ancak filtrelemeyi `useSelector` içinde yapmak her store değişiminde yeni bir dizi referansı üretip gereksiz render tetiklerdi; bu yüzden hesap bileşende `useMemo` ile yapılıyor.

**Kalan film listesi her değişimde veriden yeniden türetiliyor.**
Diziden eleman çıkarıp geri eklemek yerine `data.js` sırasına göre yeniden filtreliyorum. Böylece listeden çıkarılan film sonuna değil kendi yerine dönüyor.

**Türkçe için `toLocaleLowerCase('tr')`.**
Varsayılan küçültmede "I" harfi "i"ye dönüşür; Türkçede "ı" olmalı. Locale vermeden "Işık" araması "ışık" ile eşleşmezdi.

**`redux-logger` yalnızca geliştirmede.**
`import.meta.env.DEV` kontrolüyle canlıda devre dışı — kullanıcının konsolu kirlenmiyor.

## Geliştirilebilecek yanlar

- Filtre durumunu URL'e (`?ara=...&tur=...`) taşımak, arama sonucunu da paylaşılabilir yapardı
- Arşiv statik bir dosya; gerçek bir API'ye bağlanınca yükleniyor/hata durumları gerekecek
- Test yok; öncelikli olarak reducer ve filtreleme fonksiyonu birim testi hak ediyor

---

Bu proje bir Redux alıştırmasından yola çıktı; üzerine kalıcılık, ızgara görünümü, filtreleme ve erişilebilirlik çalışması ekleyerek bugünkü haline getirdim.
