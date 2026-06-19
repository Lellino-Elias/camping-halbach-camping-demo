import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-halbach";

const campingHalbach: CampsiteConfig = {
  name: "Campingplatz am Halbach",
  shortName: "Halbach",
  slug: "camping-halbach",
  ort: "Rainfeld",
  region: "Niederösterreich",
  brandKind: "Dauercamping",
  regionLong: "Rainfeld · Niederösterreich · rund eine Stunde von Wien",

  heroVariant: "center",

  claim: "Dein ruhiger Dauerplatz im Waldgürtel",
  claimEmphasis: "im Waldgürtel",
  emailDetail: "euer platzeigener Teich mitten im Wald",
  intro:
    "Großzügige Pachtparzellen mit Wasser, Strom, Gas und Kanal, ein platzeigener Teich zum Abkühlen und absolute Ruhe inmitten eines Waldgürtels — nur rund eine Stunde von Wien entfernt.",

  logo: { src: `${IMG}/logo-halbach.png`, alt: "Campingplatz am Halbach Logo" },

  statement: {
    text: "Ein gepflegter Platz inmitten eines Waldgürtels, in windgeschützter Lage mit intakter Fauna und Flora.",
    emphasis: "windgeschützter Lage",
  },

  pillars: [
    {
      title: "Voll versorgte Parzellen",
      text: "Jede Parzelle hat Wasser, Strom, Gas und Kanal — angeschlossen ans öffentliche Netz.",
      image: { src: `${IMG}/parzellen.webp`, alt: "Gepflegte Pachtparzellen mit Wiese am Campingplatz am Halbach" },
    },
    {
      title: "Platzeigener Teich",
      text: "Unser platzeigener Teich lädt an heißen Sommertagen zum Abkühlen und Schwimmen ein.",
      image: { src: `${IMG}/teich.webp`, alt: "Platzeigener Naturteich mit Schilf und Blüten am Halbach" },
    },
    {
      title: "Ruhe im Waldgürtel",
      text: "Absolute Ruhelage inmitten eines Waldgürtels, windgeschützt und naturnah gelegen.",
      image: { src: `${IMG}/anlage.webp`, alt: "Ruhige Wege mit Hecken und Bäumen auf der Anlage am Halbach" },
    },
  ],

  usps: [
    "Wasser, Strom, Gas & Kanal",
    "Platzeigener Teich",
    "Ganzjähriges Sanitärgebäude",
    "Windgeschützte Ruhelage",
    "Über 30 Jahre Familienhand",
    "Rund 1 Stunde von Wien",
  ],

  trust: {
    heading: "Darauf ist am Halbach Verlass",
    headingEmphasis: "am Halbach",
    intro:
      "Seit über 30 Jahren in Familienhand: ein gepflegter, sauberer Platz, in dessen Einrichtungen regelmäßig investiert wird — windgeschützt im Wald und doch nur eine Stunde von Wien.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-landschaft.webp`, alt: "Blick über die grünen Hügel rund um den Campingplatz am Halbach" },
  },

  camping: {
    heading: "Wohnen am Campingplatz Halbach",
    intro:
      "Großzügige Pachtparzellen für Mobilheim und Wohnwagen, voll versorgt und gepflegt — dazu der platzeigene Teich und das gesellige Platzleben rund ums Sonnwendfeuer.",
    features: [
      {
        title: "Stell- & Dauerplätze",
        text: "Ob saisonal oder als fixer Nebenwohnsitz — hier findet dein Wohnwagen oder Mobilheim seinen Dauerplatz.",
        image: { src: `${IMG}/wohnwagen.webp`, alt: "Wohnwagen mit Fahrrädern auf einem Stellplatz im Grünen" },
      },
      {
        title: "Mobilheim im Grünen",
        text: "Großzügige Parzellen geben deinem Mobilheim viel Raum — eingebettet in Hecken und Bäume.",
        image: { src: `${IMG}/mobilheim.webp`, alt: "Mobilheim hinter grüner Hecke am Campingplatz am Halbach" },
      },
      {
        title: "Intakte Natur ringsum",
        text: "Eine intakte Fauna und Flora umgibt den Platz — Blütenpracht und Grün, soweit das Auge reicht.",
        image: { src: `${IMG}/natur.webp`, alt: "Blühende Ringelblumen in der Natur rund um den Platz" },
      },
      {
        title: "Geselliges Platzleben",
        text: "Zur traditionellen Sonnwendfeier kommen viele Camper am Platz zusammen — Grillen und Feiern inklusive.",
        image: { src: `${IMG}/sommerfest.webp`, alt: "Camper an Bierbänken beim Sommerfest am Halbach" },
      },
      {
        title: "Sonnwendfeuer",
        text: "Jedes Jahr lodert am Platz das große Sonnwendfeuer — eine würdige Begrüßung des Sommers.",
        image: { src: `${IMG}/sonnwendfeuer.webp`, alt: "Großes Sonnwendfeuer am Abend auf der Wiese am Halbach" },
      },
      {
        title: "Hausgemachtes Buffet",
        text: "Beim Sommerfest sorgt ein Buffet mit vielen hausgemachten Köstlichkeiten für das leibliche Wohl.",
        image: { src: `${IMG}/buffet.webp`, alt: "Hausgemachte Köstlichkeiten am Buffet beim Sommerfest" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg in den Wald",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A1 Richtung St. Pölten, weiter auf die B20 ins Gölsental bis Rainfeld — der Platz liegt an der Kleinzeller Landstraße.",
      },
      {
        title: "Mit der Bahn",
        text: "Mit der Leobersdorfer Bahn ins Gölsental bis Rainfeld, das letzte Stück bequem per Taxi oder Abholung.",
      },
      {
        title: "Lage",
        text: "Mitten im Grünen und doch stadtnah — bis Wien sind es nur rund eine Stunde.",
      },
    ],
  },

  galerie: {
    heading: "Sommer am Halbach",
    headingEmphasis: "Sommer",
    intro: "Vom stillen Teich bis zum großen Sonnwendfeuer — ein paar Eindrücke vom Leben auf unserer Anlage.",
    tag: "Rainfeld · Niederösterreich",
    moreCount: 10,
    images: [
      { src: `${IMG}/teich-sommer.webp`, alt: "Sommerstimmung am platzeigenen Teich" },
      { src: `${IMG}/feuer-nacht.webp`, alt: "Sonnwendfeuer bei Einbruch der Dunkelheit" },
      { src: `${IMG}/feuer-tag.webp`, alt: "Großes Feuer zur Sonnwendfeier am Platz" },
      { src: `${IMG}/grillen.webp`, alt: "Frisch Gegrilltes beim Sommerfest am Halbach" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Dauerplatz",
    headingEmphasis: "deinen Dauerplatz",
    intro:
      "Aktuell sind alle Parzellen vergeben — gern setzen wir dich auf die Warteliste und melden uns, sobald ein Platz frei wird.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise pro Nacht — auf der Website sind keine Preise angegeben (bitte mit dem Platz bestätigen); Pachtplätze werden individuell verrechnet.",
    highlight: {
      title: "Mitten im Wald",
      text: "Absolute Ruhelage im Waldgürtel — und doch nur eine Stunde von Wien.",
    },
    categories: [
      { id: "wohnwagen", label: "Stellplatz Wohnwagen", perNight: 32, perExtraGuest: 6 },
      { id: "mobilheim", label: "Stellplatz Mobilheim", perNight: 38, perExtraGuest: 6 },
    ],
  },

  kontakt: {
    coords: { lat: 48.041371, lng: 15.721798 },
    tel: "+43 1 533 65 43",
    telHref: "tel:+43153365430",
    mail: "office@camping-halbach.at",
    adresse: "Kleinzeller Landstraße 45 · 3162 Rainfeld · Niederösterreich",
  },

  languages: ["DE"],

  nav: [
    {
      label: "Der Platz",
      href: "#camping",
      children: [
        { label: "Parzellen", href: "#camping" },
        { label: "Teich", href: "#camping" },
      ],
    },
    { label: "Galerie", href: "#galerie" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default campingHalbach;
