/* ============================================================
   TREŚCI: PROJEKTY I PRODUKTY
   Aby dodać projekt/produkt – skopiuj blok { ... }, zmień dane.
   Zdjęcie: wrzuć plik do folderu images/ i wpisz  image: "images/nazwa.jpg"
   Bez zdjęcia pokaże się zastępcza grafika w kolorze "hue".
   Opcjonalnie: gallery: ["images/a.webp", ...] oraz video: "images/obrot.mp4".
   Nigdy nie wrzucaj tu plików STL / STEP / 3MF – strona jest publiczna.
   Teksty podajesz w językach: pl, en (it dodasz później).
   ============================================================ */

window.PROJECTS = [
  {
    id: "lamp-holder",
    category: "functional",
    image: "images/lampa/zlozenie-1.webp",          // miniatura na kafelku
    gallery: [                                       // dodatkowe widoki w oknie projektu
      "images/lampa/zlozenie-2.webp",
      "images/lampa/plyta.webp",
      "images/lampa/pierscien.webp",
      "images/lampa/zdjecie.webp"                    // zdjęcie gotowego wydruku
    ],
    video: "images/lampa/obrot.mp4",
    title: { pl: "Uchwyt lampy pod półkę", en: "Under-shelf lamp holder" },
    desc:  { pl: "Uchwyt lampy bateryjnej pod półkę. Mocowanie na bagnet pozwala szybko wyjąć lampę i wymienić baterie, wkręt zabezpiecza ją przed wypadnięciem, a zwarta, solidna obudowa wygląda estetycznie.",
             en: "An under-shelf holder for a battery lamp. The bayonet mount lets you remove the lamp and change batteries quickly, a screw keeps it from dropping out, and the compact, sturdy housing looks neat." },
    material: "PETG",
    use: { pl: "Oświetlenie stanowiska druku", en: "Print station lighting" }
  },
  {
    id: "shutter-cap",
    category: "functional",
    image: "images/zaslepka-rolety/zlozenie-1.webp",
    gallery: [
      "images/zaslepka-rolety/zlozenie-2.webp",
      "images/zaslepka-rolety/czesc-1.webp",
      "images/zaslepka-rolety/czesc-2.webp",
      { src: "images/zaslepka-rolety/przed.webp", label: { pl: "Przed", en: "Before" } },
      { src: "images/zaslepka-rolety/po.webp", label: { pl: "Po", en: "After" } }
    ],
    video: "images/zaslepka-rolety/obrot.mp4",
    title: { pl: "Zaślepka mocowania prowadnicy rolety", en: "Roller shutter guide bracket cover" },
    desc:  { pl: "Zaślepka na mocowanie prowadnic rolet zewnętrznych. Zakrywa śruby i uchwyt, dzięki czemu montaż wygląda czysto i estetycznie. Składa się z dwóch dopasowanych części.",
             en: "A cover for the mounting bracket of external roller shutter guides. It hides the screws and the bracket for a clean, neat finish. Made of two fitted parts." },
    material: "PETG",
    use: { pl: "Rolety zewnętrzne", en: "External roller shutters" }
  },
  {
    id: "lamp-ring",
    category: "functional",
    image: "images/pierscien-lampy/zlozenie-1.webp",
    gallery: [
      "images/pierscien-lampy/zlozenie-2.webp",
      "images/pierscien-lampy/zlozenie-3.webp",
      "images/pierscien-lampy/czesc-1.webp",
      "images/pierscien-lampy/czesc-2.webp",
      "images/pierscien-lampy/zdjecie.webp"          // zdjęcie gotowego wydruku
    ],
    video: "images/pierscien-lampy/obrot.mp4",
    title: { pl: "Pierścień dystansowy pod lampę", en: "Lamp spacer ring" },
    desc:  { pl: "Pierścień montowany pod podstawą lampy, dopasowany do jej średnicy. Składa się z dwóch połówek, boczne otwory pozwalają skręcić je ze sobą śrubami, a całość wygląda jak element oprawy.",
             en: "A ring fitted under the lamp base, matched to its diameter. Made of two halves that screw together through side holes, it looks like part of the fixture." },
    material: "PETG",
    use: { pl: "Oświetlenie", en: "Lighting" }
  },
  {
    id: "tripod-part",
    category: "functional",
    image: "images/czesc-statywu/render-1.webp",
    gallery: [
      "images/czesc-statywu/render-2.webp",
      "images/czesc-statywu/render-3.webp",
      { src: "images/czesc-statywu/porownanie.webp", label: { pl: "Wydruk i pęknięty oryginał", en: "Print and broken original" } },
      { src: "images/czesc-statywu/wkladka.webp", label: { pl: "Z metalową wkładką", en: "With the metal insert" } },
      { src: "images/czesc-statywu/zamontowana-1.webp", label: { pl: "Zamontowana", en: "Installed" } },
      { src: "images/czesc-statywu/zamontowana-2.webp", label: { pl: "Zamontowana", en: "Installed" } }
    ],
    video: "images/czesc-statywu/obrot.mp4",
    title: { pl: "Zamiennik części głowicy statywu", en: "Replacement tripod head part" },
    desc:  { pl: "Dorobiona część głowicy statywu w miejsce pękniętego oryginału. Mieści metalową wkładkę i pasuje do pozostałych elementów, więc statyw służy dalej zamiast trafić do kosza.",
             en: "A remade tripod head part replacing the cracked original. It holds the metal insert and fits the remaining components, so the tripod stays in use instead of being thrown away." },
    material: "PETG",
    use: { pl: "Statyw fotograficzny", en: "Camera tripod" }
  },
  {
    id: "p1",
    category: "functional",
    hue: 210,
    image: "",
    title: { pl: "Uchwyt na słuchawki (przykład)", en: "Headphone holder (example)" },
    desc:  { pl: "Przykładowy projekt – podmień na własny. Opisz problem, który rozwiązuje.",
             en: "Sample project – replace with your own. Describe the problem it solves." },
    material: "PETG", time: "4 h",
    use: { pl: "Biurko", en: "Desk" }
  },
  {
    id: "p2",
    category: "prototype",
    hue: 190,
    image: "",
    title: { pl: "Obudowa prototypu (przykład)", en: "Prototype enclosure (example)" },
    desc:  { pl: "Obudowa pod płytkę elektroniczną, kilka iteracji w ciągu jednego dnia.",
             en: "Enclosure for an electronics board, several iterations in a single day." },
    material: "PLA", time: "6 h",
    use: { pl: "Elektronika", en: "Electronics" }
  },
  {
    id: "p3",
    category: "own",
    hue: 230,
    image: "",
    title: { pl: "Mój autorski model (przykład)", en: "My original model (example)" },
    desc:  { pl: "Opowiedz o projekcie, który rozwijasz – inspiracja, wersje, ulepszenia.",
             en: "Tell the story of a project you're developing – inspiration, versions, improvements." },
    material: "PLA", time: "9 h",
    use: { pl: "Kolekcja", en: "Collection" }
  }
];

/* platform: "allegro" | "olx" | "vinted"  (nazwa wyświetlana poniżej)
   url: pusty = pokazuje "Wkrótce", wypełniony = przycisk "Kup na ..." */
window.PRODUCTS = [
  {
    id: "s1", hue: 210, image: "",
    title: { pl: "Produkt przykładowy 1", en: "Sample product 1" },
    price: "49 zł",
    links: [
      { platform: "Allegro Lokalnie", url: "" },
      { platform: "OLX", url: "" }
    ]
  },
  {
    id: "s2", hue: 190, image: "",
    title: { pl: "Produkt przykładowy 2", en: "Sample product 2" },
    price: "29 zł",
    links: [
      { platform: "Vinted", url: "" }
    ]
  },
  {
    id: "s3", hue: 230, image: "",
    title: { pl: "Produkt przykładowy 3", en: "Sample product 3" },
    price: "79 zł",
    links: [
      { platform: "Allegro Lokalnie", url: "" }
    ]
  }
];

