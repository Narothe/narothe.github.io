/* ============================================================
   TREŚCI: PROJEKTY I PRODUKTY
   Aby dodać projekt/produkt – skopiuj blok { ... }, zmień dane.
   Zdjęcie: wrzuć plik do folderu images/ i wpisz  image: "images/nazwa.jpg"
   Bez zdjęcia pokaże się zastępcza grafika w kolorze "hue".
   Teksty podajesz w językach: pl, en (it dodasz później).
   ============================================================ */

window.PROJECTS = [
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
  },
  {
    id: "p4",
    category: "decor",
    hue: 250,
    image: "",
    title: { pl: "Lampka warstwowa (przykład)", en: "Layered lamp (example)" },
    desc:  { pl: "Dekoracja, w której widoczne warstwy tworzą efekt wizualny.",
             en: "A decoration where the visible layers create the visual effect." },
    material: "PLA", time: "12 h",
    use: { pl: "Dekoracja", en: "Decoration" }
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

