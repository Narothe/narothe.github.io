# Narothe 3D Labs

Statyczna strona (HTML/CSS/JS) – wizytówka, portfolio i "sklep" z odnośnikami do Allegro Lokalnie / OLX / Vinted. Działa na GitHub Pages, bez serwera.

## Gdzie co zmienić
| Co | Plik |
|---|---|
| E-mail, linki do social mediów i platform | `js/config.js` |
| Projekty w portfolio i produkty w sklepie | `js/data.js` |
| Teksty PL / EN (i przyszły IT) | `js/i18n.js` |
| Wygląd, kolory (`--accent`) | `css/style.css` |
| Zdjęcia | folder `images/`, potem `image: "images/plik.jpg"` w `js/data.js` |

## Dodanie włoskiego
W `js/i18n.js` skopiuj blok `en`, nazwij go `it`, ustaw `"_name": "IT"` i przetłumacz. W `js/data.js` dopisz `it: "..."` przy tytułach i opisach (brakujące tłumaczenia wracają do angielskiego).

## Podgląd lokalny
```
python -m http.server 8000
```
Potem otwórz http://localhost:8000

## Publikacja (GitHub Pages)
Repozytorium nazwane `narothe.github.io` (konto `Narothe`) daje adres **https://narothe.github.io** bez dopisku. Pages włączasz w: Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`. Własną domenę możesz podpiąć później w tych samych ustawieniach (pole *Custom domain*) – strona używa ścieżek względnych, więc zadziała pod każdym adresem.

## Formularz wyceny
Domyślnie otwiera program pocztowy (mailto). Aby wysyłał zapytania bez tego, ustaw `formAction` w `js/config.js` (np. Formspree / Web3Forms).
