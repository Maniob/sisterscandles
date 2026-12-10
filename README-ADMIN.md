# SistersCandles — panel administratora (Netlify)

Panel pozwala po zalogowaniu **dodawać, edytować, ukrywać i usuwać produkty** w kolekcji świątecznej
(boxy prezentowe, szkło, figurki, upominki) bez ruszania kodu. Dane i zdjęcia zapisują się w Netlify
(funkcje serverless + Netlify Blobs), więc widzą je wszyscy odwiedzający.

## Wdrożenie (jednorazowo)

> Panel wymaga wdrożenia **całego projektu** (z folderem `netlify/`), a nie samego pliku `index.html`
> przeciągniętego do Netlify Drop — funkcje serwerowe nie zadziałają.

1. Wrzuć projekt na GitHub (lub użyj Netlify CLI: `npm i -g netlify-cli && netlify deploy --build --prod`).
2. Na https://app.netlify.com → **Add new site → Import an existing project** → wybierz repozytorium.
   Ustawienia budowania wczytają się same z `netlify.toml` (build: `npm run build`, publish: `dist`).
3. **Site configuration → Environment variables → Add a variable**:
   - `ADMIN_PASSWORD` = wybrane przez Ciebie, długie hasło do panelu.
4. Uruchom ponowne wdrożenie (**Deploys → Trigger deploy**).

## Używanie

- Wejdź na `https://twoja-strona.netlify.app/#admin` (albo kliknij mały napis „Panel” w stopce).
- Zaloguj się hasłem z `ADMIN_PASSWORD`. Sesja trwa 12 godzin.
- **+ Dodaj produkt**: zdjęcie (zmniejszane automatycznie), nazwa, opis, cena, kategoria. Gdy podasz cenę,
  przy produkcie pojawi się przycisk „dodaj do koszyka”. Zamiast ceny można wpisać np. „Wycena indywidualna”.
- Produkty wbudowane w stronę można **edytować i ukrywać**; usuwać można produkty dodane w panelu.
- Zmiana hasła: zmień `ADMIN_PASSWORD` i uruchom wdrożenie ponownie (wszystkie sesje wygasną).

## Test lokalny

`npm i -g netlify-cli && netlify dev` (ustaw `ADMIN_PASSWORD` w pliku `.env`), potem http://localhost:8888/#admin.
Testy API: `node test/api.test.mts`.

## Ograniczenia

- Panel zarządza produktami kolekcji świątecznej. Oferta całoroczna, regulamin i teksty zostają w kodzie.
- Produkty z dwoma wariantami cenowymi (Aniołek, Prezencik) mają ceny wariantów w `src/data.ts`.
- Zdjęcia: JPG/PNG/WebP, przed wysłaniem zmniejszane do 1400 px.
