# Kontekst projektu · pawelgrzelak.com

Anglojęzyczne portfolio Pawła Grzelaka prezentuje animacje 3D i prace inspirowane naturą. Ten plik zbiera ustalenia o zawartości, wyglądzie i działaniu strony. Szczegóły redakcyjne, zadania premierowe i propozycje mają osobne dokumenty.

## Zakres premiery i kierunek wizualny

Na pierwszą publikację wybrane są **Specimens** i **Embroidery**. Najpierw dopracowujemy Specimens jako wzór podstrony, potem Embroidery. Strona główna ma pokazywać obie prace, krótkie bio i kontakt. Ten sam wybór ma obowiązywać w nawigacji Prev/Next. Zadania i kryteria odbioru są w [checkliście premiery](RELEASE.md).

Wideo i obrazy mają mieć w portfolio zbliżony udział wizualny. Tekst zajmuje około 5% prezentacji. Przy pracy wystarczą tytuł, rok i krótki podpis, jeśli pomaga odczytać obraz. Zachowujemy ciemne, pełnoekranowe otwarcie, jasnobeżową część z pracami, szerokie marginesy, jedną kolumnę i typografię Outfit. Animacje wejścia i przejścia między stronami są oszczędne. [Wspólny arkusz stylów](../style.css)

## Struktura strony i odpowiedzialność plików

Każdy projekt ma obecnie własny katalog z plikiem `index.html` bezpośrednio w katalogu głównym. Na razie zachowujemy ten układ. W przyszłości można zebrać projekty w `projects/` i podczas publikacji przez GitHub Actions kopiować ich katalogi do katalogu głównego publikowanej strony. Wtedy plik `projects/specimens/index.html` nadal będzie dostępny pod adresem `pawelgrzelak.com/specimens/`.

| Gdzie wprowadzać zmiany | Co kontroluje dany plik |
| --- | --- |
| [Strona główna](../index.html) | Jeden film otwierający, ręcznie ułożone karty Selected Work, sekcje About Me, Tutorials i Contact. Kolejność kart w kodzie to Specimens, Specimens vol2, Embroidery, Mushrooms, Gemmules. |
| [Wspólny JavaScript](../script.js) | Klucze obiektu `PROJECTS` odpowiadają nazwom katalogów i wartościom `data-project`. Obiekt dostarcza tytuł, podtytuł, krótki opis, poster i film dla szablonu. Kolejność kluczy steruje cyklicznymi linkami Prev/Next. Obecnie Gemmules jest tu drugie, a na głównej ostatnie. Przy zmianie wyboru prac trzeba sprawdzić oba miejsca. |
| [Specimens](../specimens/index.html) i [Gemmules](../gemmules/index.html) | Rozwinięte podstrony mają własne źródła filmów otwierających wpisane w HTML, tytuł na filmie i modułową galerię poniżej. Układ Specimens jest wzorem dla nowych prezentacji. Zdjęcia, filmy w galerii i podpisy edytujemy w HTML projektu. |
| [Embroidery](../embroidery/index.html), [Specimens vol2](../specimens-vol2/index.html) i [Mushrooms](../mushrooms/index.html) | Korzystają z prostszego szablonu. Po załadowaniu strony JavaScript podstawia metryczkę, opis i poziomy film z `PROJECTS`. Wszystkie trzy opisy są robocze. |
| [All links](../links/index.html) | Osobna strona z profilami, tutorialami i zasobami CGI. Ma [własny CSS](../links/links.css) i zawiera adres Gumroad przeznaczony także do sekcji Tutorials. |

## Zasady techniczne i media

- Agenci zapisują pliki tymczasowe, notatki na później oraz materiały do ponownego wykorzystania w kolejnych zadaniach w folderze `D:\CURRENT PROJECTS\pawelgrzelak.com\codex\`.
- Serwis składa się ze statycznych plików HTML, CSS i JS, bez frameworka i etapu budowania. Zachowujemy obecny styl, preferujemy animacje CSS i pilnujemy kosztu ładowania wideo. Celem publikacji jest GitHub Pages z katalogu głównego wybranej gałęzi pod domeną `pawelgrzelak.com`. Ścieżki względne muszą działać również przy bezpośrednim wejściu na podstronę. [Reguły projektu](../AGENTS.md) · [Warunki publikacji](RELEASE.md#strona-główna-i-publikacja)
- Na głównej od szerokości 768 px wybierany jest film poziomy, poniżej tej szerokości pionowy. Filmy mają poster JPG, grają w pętli, bez dźwięku i w obrębie strony (`playsinline`). Karty Selected Work mają `preload="none"` i `data-src`. `IntersectionObserver` podłącza źródła w pobliżu widoku i wstrzymuje miniatury po opuszczeniu widoku. [Znaczniki mediów](../index.html) · [Obsługa odtwarzania](../script.js)
- Materiały źródłowe można przeciągnąć na [konwerter wideo](../utility_scripts/convert-videos.bat). Nazwa z `landing` wybiera preset filmu otwierającego, a np. `specimens_vol1-desktop.mp4` wybiera preset karty. Miniatury trafiają do `assets/cards/<projekt>/`, otwarcie strony głównej do `assets/landings/home/`, a otwarcie Specimens do `assets/landings/specimens/`. Każdy zestaw zawiera warianty desktop i mobile. Filmy mają 24 kl./s i są bez dźwięku. MP4 używa AV1 i `faststart`, WebM używa VP9, a poster JPG ma wymiary MP4. [Ustawienia obu presetów](../utility_scripts/convert-videos.ps1)
- Karty mają wymiary Vol. 2. Na desktopie MP4 i WebM mają odpowiednio 1440×810 i 960×540, na telefonie 900×1600 i 540×960. Dedykowane landingi mają 1920×1080 i 1280×720 na desktopie oraz 1080×1920 i 720×1280 na telefonie. Strona główna i Specimens mają oddzielne filmy otwierające. Przy nowym eksporcie sprawdzamy wybór źródła, detale, gradienty i czas startu przez sieć komórkową. [Strona główna](../index.html) · [Specimens](../specimens/index.html)
- Nawigacja ujawnia się po przewinięciu połowy sekcji otwierającej na głównej i podstronach z pełnoekranowym otwarciem. Rozwinięte menu mobilne blokuje przewijanie. Lokalna kopia Lenis wygładza przewijanie kółkiem, gdy użytkownik zezwala na animacje. W przeglądarkach z obsługą View Transitions kliknięcie karty zapisuje pozycję w `sessionStorage`, co umożliwia powrót do tego samego miejsca w galerii. Portfolio pobiera Outfit z Google Fonts i ikony Font Awesome z CDN. [Skrypt nawigacji](../script.js) · [Zależności strony głównej](../index.html)

## Planowane treści i koncepcje

**Meble i wnętrza.** Planowany projekt ma pokazać meble i wnętrza zaprojektowane przez Pawła w Massive Design. Do prezentacji trzeba zebrać zdjęcia lub inne obrazy wybranych realizacji.

**Wystawy, galerie i konkursy.** Podsekcja „Exhibitions & Competitions” w [About Me](../index.html#about) zawiera trzy wpisy wystawowe. Wpis o konkursie związanym z grzybami pozostaje w planach.

- *Specimens* — wystawa MuseumWeek *Reconciliation with the Living*, online w 2022 r. i we Florencji w 2023 r. [Źródła do wystawy MuseumWeek](SPECIMENS.md#wystawa-museumweek)
- *Symplasma: Experiment* — cykl pokazany na wystawie zbiorowej Verse *Imperfections* przy 4 Cromwell Place w Londynie, 22–27 lutego 2023 r. [Strona wystawy na Verse](https://verse.works/exhibitions/symplasmaexperiment-imperfections)
- *Padina #71* — praca z kolekcji Zancana pokazana na wystawie *The Green Collection* przy 9 Cork Street w Londynie, od 28 września do 1 października 2022 r. [Katalog wystawy na Verse](https://verse.works/exhibitions/the-green-collection) · [Padina #71 na fxhash](https://www.fxhash.xyz/gentk/663737)
- Konkurs związany z grzybami — nazwa konkursu i link do strony organizatora pozostają do ustalenia.

**Drugi film na stronie głównej.** Pomysł zakłada autorskie otwarcie i osobny montaż prac komercyjnych przed Selected Work. Decyzja zależy od pomiarów po optymalizacji mediów oraz od tego, jak szybko na telefonie można dotrzeć do projektów. [Koncepcja i kryteria oceny](DOUBLE-LANDING-PLAN.md)

## Dokumenty uzupełniające

- [Checklista premiery](RELEASE.md) — zadania do odhaczenia dla obu prac, strony głównej, domeny i HTTPS.
- [Materiały do Specimens](SPECIMENS.md) — źródła do serii A–E z 2022 r., warsztat Houdini/Vellum i Redshift, katalogi wystaw oraz robocze podpisy po angielsku.
- [Pomysły na usprawnienia](IMPROVEMENT-IDEAS.md) — kwestie techniczne i redakcyjne do rozważenia poza checklistą premiery.
- [Koncepcja drugiego otwarcia](DOUBLE-LANDING-PLAN.md) — proponowana treść, sposób ładowania drugiego filmu i warunki jego oceny.
