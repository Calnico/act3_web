import { Locale } from "./locales";

const categories: Record<string, Record<Locale, string>> = {
  Tecnología: {
    es: "Tecnología",
    en: "Technology",
    fr: "Technologie",
    it: "Tecnologia",
    de: "Technologie",
  },
  Ciencias: {
    es: "Ciencias",
    en: "Sciences",
    fr: "Sciences",
    it: "Scienze",
    de: "Naturwissenschaften",
  },
  Humanidades: {
    es: "Humanidades",
    en: "Humanities",
    fr: "Sciences humaines",
    it: "Discipline umanistiche",
    de: "Geisteswissenschaften",
  },
  Diseño: {
    es: "Diseño",
    en: "Design",
    fr: "Design",
    it: "Design",
    de: "Design",
  },
};
const bookDescriptions: Partial<Record<Locale, string[]>> = {
  en: [
    "A practical introduction to computational thinking and program design.",
    "A look at human-centred design and the objects around us.",
    "An exploration of the fundamental ideas of physics.",
    "Reflections on community, public space and university life.",
    "Methods for turning data into useful knowledge.",
    "Critical thinking tools for teaching and research.",
    "Mathematical concepts explained through problems and examples.",
    "Fundamentals of layout, typography and visual communication.",
    "Network architectures and the foundations of digital communication.",
    "An introduction to contemporary biology and its questions.",
    "Sample issue on web development and artificial intelligence.",
    "Sample issue devoted to editorial design.",
  ],
  fr: [
    "Introduction pratique à la pensée informatique et à la conception de programmes.",
    "Un regard sur le design centré sur les personnes et les objets du quotidien.",
    "Une exploration des idées fondamentales de la physique.",
    "Réflexions sur la communauté, l’espace public et la vie universitaire.",
    "Des méthodes pour transformer les données en connaissances utiles.",
    "Des outils de pensée critique pour l’enseignement et la recherche.",
    "Des concepts mathématiques expliqués par des problèmes et des exemples.",
    "Les bases de la composition, de la typographie et de la communication visuelle.",
    "Architectures réseau et bases de la communication numérique.",
    "Une introduction à la biologie contemporaine et à ses questions.",
    "Numéro de démonstration sur le développement web et l’intelligence artificielle.",
    "Numéro de démonstration consacré au design éditorial.",
  ],
  it: [
    "Introduzione pratica al pensiero computazionale e alla progettazione di programmi.",
    "Uno sguardo al design centrato sulle persone e agli oggetti quotidiani.",
    "Un’esplorazione delle idee fondamentali della fisica.",
    "Riflessioni sulla comunità, lo spazio pubblico e la vita universitaria.",
    "Metodi per trasformare i dati in conoscenze utili.",
    "Strumenti di pensiero critico per la didattica e la ricerca.",
    "Concetti matematici spiegati attraverso problemi ed esempi.",
    "Fondamenti di composizione, tipografia e comunicazione visiva.",
    "Architetture di rete e fondamenti della comunicazione digitale.",
    "Un’introduzione alla biologia contemporanea e alle sue domande.",
    "Numero dimostrativo sullo sviluppo web e sull’intelligenza artificiale.",
    "Numero dimostrativo dedicato al design editoriale.",
  ],
  de: [
    "Eine praktische Einführung in algorithmisches Denken und Programmentwurf.",
    "Ein Blick auf menschenzentriertes Design und Alltagsgegenstände.",
    "Eine Erkundung der grundlegenden Ideen der Physik.",
    "Gedanken zu Gemeinschaft, öffentlichem Raum und Hochschulleben.",
    "Methoden zur Umwandlung von Daten in nützliches Wissen.",
    "Werkzeuge für kritisches Denken in Lehre und Forschung.",
    "Mathematische Konzepte anhand von Aufgaben und Beispielen.",
    "Grundlagen von Layout, Typografie und visueller Kommunikation.",
    "Netzwerkarchitekturen und Grundlagen digitaler Kommunikation.",
    "Eine Einführung in die heutige Biologie und ihre Fragen.",
    "Beispielausgabe über Webentwicklung und künstliche Intelligenz.",
    "Beispielausgabe zum Editorial Design.",
  ],
};
const spaceDescriptions: Partial<Record<Locale, string[]>> = {
  en: [
    "Individual desk by the window. Quiet work.",
    "Table for reading and shared study.",
    "Work table for team projects.",
    "Space for meetings and collaboration.",
  ],
  fr: [
    "Poste individuel près de la fenêtre. Travail silencieux.",
    "Table de lecture et d’étude partagée.",
    "Table de travail pour les projets en équipe.",
    "Espace de réunion et de collaboration.",
  ],
  it: [
    "Postazione individuale vicino alla finestra. Lavoro silenzioso.",
    "Tavolo per lettura e studio condiviso.",
    "Tavolo per progetti di gruppo.",
    "Spazio per riunioni e collaborazione.",
  ],
  de: [
    "Einzelplatz am Fenster. Ruhiges Arbeiten.",
    "Tisch zum Lesen und gemeinsamen Lernen.",
    "Arbeitstisch für Teamprojekte.",
    "Raum für Besprechungen und Zusammenarbeit.",
  ],
};
export function categoryLabel(name: string, locale: Locale) {
  return categories[name]?.[locale] || name;
}
// Translation slots correspond to the explicitly identified academic seed catalogue.
// New records retain their stored description until translations are supplied.
export function bookDescription(
  id: number,
  description: string,
  locale: Locale,
) {
  return bookDescriptions[locale]?.[id - 1] || description;
}
export function spaceDescription(
  id: number,
  description: string,
  locale: Locale,
) {
  return spaceDescriptions[locale]?.[id - 1] || description;
}
