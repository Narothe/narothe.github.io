/* ============================================================
   TREŚCI: PROJEKTY I PRODUKTY
   Aby dodać projekt/produkt - skopiuj blok { ... }, zmień dane.
   Zdjęcie: wrzuć plik do folderu images/ i wpisz  image: "images/nazwa.jpg"
   Bez zdjęcia pokaże się zastępcza grafika w kolorze "hue".
   Opcjonalnie: gallery: ["images/a.webp", ...] oraz video: "images/obrot.mp4".
   Wersja jasna (pokazuje się w jasnym motywie): zamiast "ścieżki" wpisz
   { src: "images/a.webp", light: "images/a-jasny.webp" } - dotyczy image, video i elementów gallery.
   Nigdy nie wrzucaj tu plików STL / STEP / 3MF - strona jest publiczna.
   Teksty podajesz w językach: pl, en (it dodasz później).
   ============================================================ */

window.PROJECTS = [
  {
    id: "lamp-holder",
    category: "functional",
    image: { src: "images/lampa/zlozenie-1.webp", light: "images/lampa/zlozenie-1-jasny.webp" },   // miniatura na kafelku
    gallery: [                                       // dodatkowe widoki w oknie projektu
      { src: "images/lampa/zlozenie-2.webp", light: "images/lampa/zlozenie-2-jasny.webp" },
      { src: "images/lampa/plyta.webp", light: "images/lampa/plyta-jasny.webp" },
      { src: "images/lampa/pierscien.webp", light: "images/lampa/pierscien-jasny.webp" },
      "images/lampa/zdjecie.webp"                    // zdjęcie gotowego wydruku
    ],
    video: { src: "images/lampa/obrot.mp4", light: "images/lampa/obrot-jasny.mp4" },
    title: { pl: "Uchwyt lampy pod półkę", en: "Under-shelf lamp holder" },
    desc:  { pl: "Uchwyt lampy bateryjnej pod półkę. Mocowanie na bagnet pozwala szybko wyjąć lampę i wymienić baterie, wkręt zabezpiecza ją przed wypadnięciem, a zwarta, solidna obudowa wygląda estetycznie.",
             en: "An under-shelf holder for a battery lamp. The bayonet mount lets you remove the lamp and change batteries quickly, a screw keeps it from dropping out, and the compact, sturdy housing looks neat." },
    material: "PETG",
    use: { pl: "Oświetlenie stanowiska druku", en: "Print station lighting" }
  },
  {
    id: "shutter-cap",
    category: "functional",
    image: { src: "images/zaslepka-rolety/zlozenie-1.webp", light: "images/zaslepka-rolety/zlozenie-1-jasny.webp" },
    gallery: [
      { src: "images/zaslepka-rolety/zlozenie-2.webp", light: "images/zaslepka-rolety/zlozenie-2-jasny.webp" },
      { src: "images/zaslepka-rolety/czesc-1.webp", light: "images/zaslepka-rolety/czesc-1-jasny.webp" },
      { src: "images/zaslepka-rolety/czesc-2.webp", light: "images/zaslepka-rolety/czesc-2-jasny.webp" },
      { src: "images/zaslepka-rolety/przed.webp", label: { pl: "Przed", en: "Before" } },
      { src: "images/zaslepka-rolety/po.webp", label: { pl: "Po", en: "After" } }
    ],
    video: { src: "images/zaslepka-rolety/obrot.mp4", light: "images/zaslepka-rolety/obrot-jasny.mp4" },
    title: { pl: "Zaślepka mocowania prowadnicy rolety", en: "Roller shutter guide bracket cover" },
    desc:  { pl: "Zaślepka na mocowanie prowadnic rolet zewnętrznych. Zakrywa śruby i uchwyt, dzięki czemu montaż wygląda czysto i estetycznie. Składa się z dwóch dopasowanych części.",
             en: "A cover for the mounting bracket of external roller shutter guides. It hides the screws and the bracket for a clean, neat finish. Made of two fitted parts." },
    material: "PETG",
    use: { pl: "Rolety zewnętrzne", en: "External roller shutters" }
  },
  {
    id: "lamp-ring",
    category: "functional",
    image: { src: "images/pierscien-lampy/zlozenie-1.webp", light: "images/pierscien-lampy/zlozenie-1-jasny.webp" },
    gallery: [
      { src: "images/pierscien-lampy/zlozenie-2.webp", light: "images/pierscien-lampy/zlozenie-2-jasny.webp" },
      { src: "images/pierscien-lampy/zlozenie-3.webp", light: "images/pierscien-lampy/zlozenie-3-jasny.webp" },
      { src: "images/pierscien-lampy/czesc-1.webp", light: "images/pierscien-lampy/czesc-1-jasny.webp" },
      { src: "images/pierscien-lampy/czesc-2.webp", light: "images/pierscien-lampy/czesc-2-jasny.webp" },
      "images/pierscien-lampy/zdjecie.webp"          // zdjęcie gotowego wydruku
    ],
    video: { src: "images/pierscien-lampy/obrot.mp4", light: "images/pierscien-lampy/obrot-jasny.mp4" },
    title: { pl: "Pierścień dystansowy pod lampę", en: "Lamp spacer ring" },
    desc:  { pl: "Pierścień montowany pod podstawą lampy, dopasowany do jej średnicy. Składa się z dwóch połówek, boczne otwory pozwalają skręcić je ze sobą śrubami, a całość wygląda jak element oprawy.",
             en: "A ring fitted under the lamp base, matched to its diameter. Made of two halves that screw together through side holes, it looks like part of the fixture." },
    material: "PETG",
    use: { pl: "Oświetlenie", en: "Lighting" }
  },
  {
    id: "tripod-part",
    category: "functional",
    image: { src: "images/czesc-statywu/render-1.webp", light: "images/czesc-statywu/render-1-jasny.webp" },
    gallery: [
      { src: "images/czesc-statywu/render-2.webp", light: "images/czesc-statywu/render-2-jasny.webp" },
      { src: "images/czesc-statywu/render-3.webp", light: "images/czesc-statywu/render-3-jasny.webp" },
      { src: "images/czesc-statywu/porownanie.webp", label: { pl: "Wydruk i pęknięty oryginał", en: "Print and broken original" } },
      { src: "images/czesc-statywu/wkladka.webp", label: { pl: "Z metalową wkładką", en: "With the metal insert" } },
      { src: "images/czesc-statywu/zamontowana-1.webp", label: { pl: "Zamontowana", en: "Installed" } },
      { src: "images/czesc-statywu/zamontowana-2.webp", label: { pl: "Zamontowana", en: "Installed" } }
    ],
    video: { src: "images/czesc-statywu/obrot.mp4", light: "images/czesc-statywu/obrot-jasny.mp4" },
    title: { pl: "Zamiennik części głowicy statywu", en: "Replacement tripod head part" },
    desc:  { pl: "Dorobiona część głowicy statywu w miejsce pękniętego oryginału. Mieści metalową wkładkę i pasuje do pozostałych elementów, więc statyw służy dalej zamiast trafić do kosza.",
             en: "A remade tripod head part replacing the cracked original. It holds the metal insert and fits the remaining components, so the tripod stays in use instead of being thrown away." },
    material: "PETG",
    use: { pl: "Statyw fotograficzny", en: "Camera tripod" }
  },
  {
    id: "wall-collar",
    category: "functional",
    image: { src: "images/rozeta-sciana/zlozenie-1.webp", light: "images/rozeta-sciana/zlozenie-1-jasny.webp" },
    gallery: [
      { src: "images/rozeta-sciana/zlozenie-2.webp", light: "images/rozeta-sciana/zlozenie-2-jasny.webp" },
      { src: "images/rozeta-sciana/czesc.webp", light: "images/rozeta-sciana/czesc-jasny.webp" },
      { src: "images/rozeta-sciana/kolek.webp", light: "images/rozeta-sciana/kolek-jasny.webp" },
      { src: "images/rozeta-sciana/zamontowana-1.webp", label: { pl: "Zamontowana", en: "Installed" } },
      { src: "images/rozeta-sciana/zamontowana-2.webp", label: { pl: "Zamontowana", en: "Installed" } }
    ],
    video: { src: "images/rozeta-sciana/obrot.mp4", light: "images/rozeta-sciana/obrot-jasny.mp4" },
    title: { pl: "Rozeta maskująca przejście rury przez ścianę", en: "Wall collar for a pipe passing through a wall" },
    desc:  { pl: "Biała rozeta zakrywająca nierówny otwór wokół rury wyprowadzonej przez elewację. Składa się z kilku części łączonych kołkiem oraz śrubami M3, więc można ją założyć bez zdejmowania rury.",
             en: "A white collar that covers the rough opening around a pipe leading through a facade. Made of several parts joined with a pin and M3 screws, it can be fitted without removing the pipe." },
    material: "PETG",
    use: { pl: "Elewacja, instalacje", en: "Facade, installations" }
  },
  {
    id: "camera-bracket",
    category: "functional",
    image: { src: "images/uchwyt-kamery/render-1.webp", light: "images/uchwyt-kamery/render-1-jasny.webp" },
    gallery: [
      { src: "images/uchwyt-kamery/render-2.webp", light: "images/uchwyt-kamery/render-2-jasny.webp" },
      { src: "images/uchwyt-kamery/render-3.webp", light: "images/uchwyt-kamery/render-3-jasny.webp" },
      { src: "images/uchwyt-kamery/z-kamera.webp", label: { pl: "Z kamerą", en: "With the camera" } },
      { src: "images/uchwyt-kamery/zamontowany.webp", label: { pl: "Zamontowany w klapie", en: "Fitted in the tailgate" } },
      { src: "images/uchwyt-kamery/kamera-na-miejscu.webp", label: { pl: "Kamera na miejscu", en: "Camera in place" } }
    ],
    video: { src: "images/uchwyt-kamery/obrot.mp4", light: "images/uchwyt-kamery/obrot-jasny.mp4" },
    title: { pl: "Uchwyt kamery cofania - Hyundai Tucson 2023", en: "Reversing camera bracket - Hyundai Tucson 2023" },
    desc:  { pl: "Część do Hyundaia Tucson 2023. Kupiony zamiennik kamery cofania miał inne punkty montażowe niż oryginał, więc uchwyt trzeba było dostosować. Kamerę przykręca się do niego wkrętami, a całość do plastikowej ramki w listwie klapy bagażnika, dzięki czemu obiektyw trzyma się stabilnie w swoim miejscu.",
             en: "A part for the 2023 Hyundai Tucson. The replacement reversing camera that was bought had different mounting points than the original, so the bracket had to be adapted. The camera screws onto it and the whole assembly screws to the plastic frame in the tailgate trim, keeping the lens stable in its place." },
    material: "PETG",
    use: { pl: "Motoryzacja", en: "Automotive" }
  },
  {
    id: "saw-adapter",
    category: "functional",
    image: { src: "images/adapter-pily/render-1.webp", light: "images/adapter-pily/render-1-jasny.webp" },
    gallery: [
      { src: "images/adapter-pily/render-2.webp", light: "images/adapter-pily/render-2-jasny.webp" },
      { src: "images/adapter-pily/render-3.webp", light: "images/adapter-pily/render-3-jasny.webp" },
      "images/adapter-pily/zdjecie.webp"             // zdjęcie gotowego wydruku
    ],
    video: { src: "images/adapter-pily/obrot.mp4", light: "images/adapter-pily/obrot-jasny.mp4" },
    title: { pl: "Adapter odciągu trocin do piły", en: "Sawdust extraction adapter for a saw" },
    desc:  { pl: "Stożkowy adapter łączący wylot trocin piły z rurą odciągu. Pozwala podłączyć odciąg tam, gdzie nie pasują gotowe złączki, dzięki czemu trociny trafiają do odciągu zamiast na stanowisko pracy.",
             en: "A conical adapter joining the saw's dust outlet to an extraction pipe. It lets you connect extraction where off-the-shelf fittings don't fit, so sawdust goes into the extractor instead of onto the workspace." },
    use: { pl: "Warsztat", en: "Workshop" }
  }
];

/* platform: "allegro" | "olx" | "vinted"  (nazwa wyświetlana poniżej)
   url: pusty = pokazuje "Wkrótce", wypełniony = przycisk "Kup na ..." */
window.PRODUCTS = [
  {
    id: "snowflakes-4",
    image: "images/sniezynki/4-glowne.webp",
    gallery: [
      "images/sniezynki/4-warstwy.webp",
      "images/sniezynki/4-pudelko.webp",
      { src: "images/sniezynki/style-1-4.webp", label: { pl: "Style 1-4", en: "Styles 1-4" } },
      { src: "images/sniezynki/style-5-8.webp", label: { pl: "Style 5-8", en: "Styles 5-8" } },
      { src: "images/sniezynki/wizualizacja-ai.webp", label: { pl: "Wizualizacja AI", en: "AI visualisation" } }
    ],
    title: { pl: "Śnieżynki z imieniem - 4 szt.", en: "Personalised snowflakes - set of 4" },
    desc:  { pl: "Ażurowe, białe śnieżynki o średnicy ok. 8 cm, każda z wybranym imieniem. Imię jest wypukłe, a każda ozdoba ma sznurek do zawieszenia. Do wyboru 8 stylów oraz kolory imienia i sznurka. Zestaw przychodzi w sztywnym pudełku.",
             en: "Openwork white snowflakes about 8 cm across, each with a name of your choice. The raised name sits in the centre and every ornament comes with a hanging cord. Choose from 8 styles and from name and cord colours. Delivered in a rigid storage box." },
    price: "15 zł",
    material: "PLA",
    use: { pl: "Ozdoba choinkowa, prezent", en: "Christmas tree ornament, gift" },
    links: [
      { platform: "Allegro Lokalnie", url: "https://allegrolokalnie.pl/oferta/sniezynki-ozdoby-choinkowe-3d-z-imieniem-4-szt" }
    ]
  },
  {
    id: "snowflakes-6",
    image: "images/sniezynki/6-glowne.webp",
    gallery: [
      "images/sniezynki/6-warstwy.webp",
      "images/sniezynki/6-pudelko.webp",
      { src: "images/sniezynki/style-1-4.webp", label: { pl: "Style 1-4", en: "Styles 1-4" } },
      { src: "images/sniezynki/style-5-8.webp", label: { pl: "Style 5-8", en: "Styles 5-8" } },
      { src: "images/sniezynki/wizualizacja-ai.webp", label: { pl: "Wizualizacja AI", en: "AI visualisation" } }
    ],
    title: { pl: "Śnieżynki z imieniem - 6 szt.", en: "Personalised snowflakes - set of 6" },
    desc:  { pl: "Ażurowe, białe śnieżynki o średnicy ok. 8 cm, każda z wybranym imieniem. Imię jest wypukłe, a każda ozdoba ma sznurek do zawieszenia. Do wyboru 8 stylów oraz kolory imienia i sznurka. Zestaw przychodzi w sztywnym pudełku.",
             en: "Openwork white snowflakes about 8 cm across, each with a name of your choice. The raised name sits in the centre and every ornament comes with a hanging cord. Choose from 8 styles and from name and cord colours. Delivered in a rigid storage box." },
    price: "21 zł",
    material: "PLA",
    use: { pl: "Ozdoba choinkowa, prezent", en: "Christmas tree ornament, gift" },
    links: [
      { platform: "Allegro Lokalnie", url: "https://allegrolokalnie.pl/oferta/sniezynki-ozdoby-choinkowe-3d-z-imieniem-6-szt" }
    ]
  },
  {
    id: "snowflakes-8",
    image: "images/sniezynki/8-glowne.webp",
    gallery: [
      "images/sniezynki/8-warstwy.webp",
      "images/sniezynki/8-pudelko.webp",
      { src: "images/sniezynki/style-1-4.webp", label: { pl: "Style 1-4", en: "Styles 1-4" } },
      { src: "images/sniezynki/style-5-8.webp", label: { pl: "Style 5-8", en: "Styles 5-8" } },
      { src: "images/sniezynki/wizualizacja-ai.webp", label: { pl: "Wizualizacja AI", en: "AI visualisation" } }
    ],
    title: { pl: "Śnieżynki z imieniem - 8 szt.", en: "Personalised snowflakes - set of 8" },
    desc:  { pl: "Ażurowe, białe śnieżynki o średnicy ok. 8 cm, każda z wybranym imieniem. Imię jest wypukłe, a każda ozdoba ma sznurek do zawieszenia. Do wyboru 8 stylów oraz kolory imienia i sznurka. Zestaw przychodzi w sztywnym pudełku.",
             en: "Openwork white snowflakes about 8 cm across, each with a name of your choice. The raised name sits in the centre and every ornament comes with a hanging cord. Choose from 8 styles and from name and cord colours. Delivered in a rigid storage box." },
    price: "27 zł",
    material: "PLA",
    use: { pl: "Ozdoba choinkowa, prezent", en: "Christmas tree ornament, gift" },
    links: [
      { platform: "Allegro Lokalnie", url: "https://allegrolokalnie.pl/oferta/sniezynki-ozdoby-choinkowe-3d-z-imieniem-6-szt-sq2" }
    ]
  },
  {
    id: "j10-standard",
    image: "images/organizery-j10/standard-3.webp",
    gallery: [
      "images/organizery-j10/standard-2.webp",
      "images/organizery-j10/standard-1.webp",
      "images/organizery-j10/standard-4.webp",
      "images/organizery-j10/standard-5.webp",
      "images/organizery-j10/standard-6.webp"
    ],
    title: { pl: "Organizer do schowka Nissan Qashqai J10", en: "Armrest storage organiser for Nissan Qashqai J10" },
    desc:  { pl: "Organizer do schowka pod podłokietnikiem Nissan Qashqai J10 (przedlift i polift, 2006-2013). Montuje się nad portem USB bez wiercenia i narzędzi, tworząc dodatkową półkę na drobiazgi, a port USB i minijack zostają dostępne. Filcowe podkładki na rogach chronią schowek i zapobiegają przesuwaniu się organizera. Wymiary wewnętrzne: 121 × 99 × 28 mm.",
             en: "An organiser for the armrest storage compartment of the Nissan Qashqai J10 (pre-facelift and facelift, 2006-2013). It fits above the USB port with no drilling or tools, adding a shelf for small items while the USB port and mini-jack stay accessible. Felt pads on the corners protect the compartment and keep the organiser from sliding. Inner size: 121 × 99 × 28 mm." },
    price: "35 zł",
    material: "PETG",
    use: { pl: "Nissan Qashqai J10 (2006-2013)", en: "Nissan Qashqai J10 (2006-2013)" },
    links: [
      { platform: "Allegro Lokalnie", url: "https://allegrolokalnie.pl/oferta/organizer-do-schowka-pod-podlokietnikiem-nissan-qashqai-j10" }
    ]
  },
  {
    id: "j10-coins",
    image: "images/organizery-j10/monety-2.webp",
    gallery: [
      "images/organizery-j10/monety-3.webp",
      "images/organizery-j10/monety-1.webp",
      "images/organizery-j10/monety-4.webp",
      "images/organizery-j10/monety-5.webp",
      "images/organizery-j10/monety-6.webp",
      "images/organizery-j10/monety-7.webp"
    ],
    title: { pl: "Organizer do schowka Nissan Qashqai J10 z przegródką na monety", en: "Nissan Qashqai J10 armrest organiser with a coin slot" },
    desc:  { pl: "Organizer do schowka pod podłokietnikiem Nissan Qashqai J10 (przedlift i polift, 2006-2013) z przegródką na monety w rogu (wewnątrz 25 × 25 mm), dzięki której drobne nie przemieszczają się po schowku. Montuje się nad portem USB bez wiercenia, a port USB i minijack zostają dostępne. Wymiary wewnętrzne: 121 × 99 × 28 mm.",
             en: "An organiser for the armrest storage compartment of the Nissan Qashqai J10 (pre-facelift and facelift, 2006-2013) with a coin slot in one corner (25 × 25 mm inside), so loose change stays put. It fits above the USB port with no drilling, while the USB port and mini-jack stay accessible. Inner size: 121 × 99 × 28 mm." },
    price: "35 zł",
    material: "PETG",
    use: { pl: "Nissan Qashqai J10 (2006-2013)", en: "Nissan Qashqai J10 (2006-2013)" },
    links: [
      { platform: "Allegro Lokalnie", url: "https://allegrolokalnie.pl/oferta/organizer-do-schowka-pod-podlokietnikiem-nissan-qashqai-j10-na-monety-d7b" }
    ]
  },
  {
    id: "j10-deep",
    image: "images/organizery-j10/poglebiany-3.webp",
    gallery: [
      "images/organizery-j10/poglebiany-2.webp",
      "images/organizery-j10/poglebiany-1.webp",
      "images/organizery-j10/poglebiany-4.webp",
      "images/organizery-j10/poglebiany-5.webp",
      "images/organizery-j10/poglebiany-6.webp",
      "images/organizery-j10/poglebiany-7.webp",
      "images/organizery-j10/poglebiany-8.webp"
    ],
    title: { pl: "Pogłębiany organizer do schowka Nissan Qashqai J10", en: "Deep armrest organiser for Nissan Qashqai J10" },
    desc:  { pl: "Powiększony organizer do schowka pod podłokietnikiem Nissan Qashqai J10 (przedlift i polift, 2006-2013). Skośna konstrukcja zwiększa pojemność: wysokość rośnie od 28 do 58 mm przy wymiarach wewnętrznych 121 × 99 mm. Montuje się nad portem USB bez wiercenia. Przy dłuższych pendrive'ach lub przewodach USB dostęp do portu może być ograniczony.",
             en: "An enlarged organiser for the armrest storage compartment of the Nissan Qashqai J10 (pre-facelift and facelift, 2006-2013). The sloped design adds capacity: the height grows from 28 to 58 mm over a 121 × 99 mm inner footprint. It fits above the USB port with no drilling. With longer flash drives or USB cables, access to the port may be limited." },
    price: "45 zł",
    material: "PETG",
    use: { pl: "Nissan Qashqai J10 (2006-2013)", en: "Nissan Qashqai J10 (2006-2013)" },
    links: [
      { platform: "Allegro Lokalnie", url: "https://allegrolokalnie.pl/oferta/poglebiany-organizer-do-schowka-pod-podlokietnikiem-nissan-qashqai-j10" }
    ]
  }
];

