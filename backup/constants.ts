import { Service, Project, Partner } from './types';

export const COMPANY_NAME = "Ayed Real Estate";
export const TAGLINE = "WIR DESIGNEN, BAUEN UND RENOVIEREN FÜR SIE WOHNHÄUSER, EIN- UND MEHRFAMILIENHÄUSER.";

export const SERVICES: Service[] = [
  {
    id: 'planning',
    title: 'PLANUNG & DESIGN',
    description: 'Architekturdesign und umfassender Planungsservice vom Konzept bis zur Fertigstellung. Wir helfen bei Bauanträgen und Designideen.',
    iconName: 'PenTool'
  },
  {
    id: 'renovation',
    title: 'BAUSANIERUNG',
    description: 'Wir erwecken alte Gebäude zu neuem Leben. Spezialisiert auf Altbausanierung und Modernisierung, wie beim Alten Bahnhof.',
    iconName: 'Hammer'
  },
  {
    id: 'drywall',
    title: 'TROCKENBAU',
    description: 'Professionelle Fliesenarbeiten, Gips- und Stuckinstallationen sowie Deckenmontage für den perfekten Innenraum.',
    iconName: 'Layers'
  },
  {
    id: 'demolition',
    title: 'ABRISSARBEITEN',
    description: 'Sicherer Abriss und fachgerechte Entsorgung von Wohn- und Geschäftsgebäuden sowie Standortvorbereitung.',
    iconName: 'Trash2'
  },
  {
    id: 'garden-houses',
    title: 'GARTENHÄUSER',
    description: 'Verkauf und Aufbau von hochwertigen Gartenhäusern, Holzstudios und Sommerhäusern.',
    iconName: 'Home'
  },
  {
    id: 'maintenance',
    title: 'REPARATUR',
    description: 'Umfassende Instandsetzungsarbeiten und Wartungsdienste für Ihre Immobilie.',
    iconName: 'Wrench'
  },
  {
    id: 'landscaping',
    title: 'GARTENARBEITEN',
    description: 'Pflasterarbeiten, Landschaftsgestaltung und Außenanlageneinrichtung für private und gewerbliche Projekte.',
    iconName: 'Trees' // Assuming Trees/Leaf icon available
  },
  {
    id: 'roofing',
    title: 'DACHARBEITEN',
    description: 'Dachreinigung, Reparatur, Versiegelung und Austausch zur Werterhaltung Ihrer Immobilie.',
    iconName: 'ArrowUp'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'negenborn',
    title: 'Einfamilienhaus Negenborn',
    location: '37643 Negenborn',
    category: 'residential',
    description: 'Ein attraktives Haus direkt an der Durchgangsstraße am Ortsrand.',
    details: ['Wohnfläche: ca. 148 m²', 'Grundstück: ca. 204 m²', 'Zzgl. 60 m² Keller'],
    imageUrl: 'https://picsum.photos/800/600?random=1' // Will be replaced with generated image
  },
  {
    id: 'feldberg',
    title: 'Wohnhaus mit Pool',
    location: 'Feldberger Seenlandschaft, OT Wrechen',
    category: 'residential',
    description: 'Wohn- und Ferienimmobilie ruhig gelegen auf einem großen Grundstück mit Obstbäumen und Pool in Seenähe.',
    details: ['Grundstück: 4.518 m²', '4 Einheiten', 'Gesamtfläche: ca. 267 m²'],
    imageUrl: 'https://picsum.photos/800/600?random=2'
  },
  {
    id: 'seehausen-station',
    title: 'Alter Bahnhof / Hotel',
    location: 'Seehausen (Oberuckersee)',
    category: 'hospitality',
    description: 'Ehemaliges Bahnhofsgebäude mit Nebengebäuden. Revitalisierung zu einem Hotelprojekt.',
    details: ['Teilfläche ca. 11.150 m²', 'Historisches Gebäude', 'Touristische Nutzung'],
    imageUrl: 'https://picsum.photos/800/600?random=3'
  },
  {
    id: 'deutleben',
    title: 'Landwirtschaftliches Werkstattgelände',
    location: 'Wettin-Löbejün, OT Deutleben',
    category: 'commercial',
    description: 'Großes Werkstattgelände in landwirtschaftlich geprägter Umgebung.',
    details: ['Grundstück: ca. 9.332 m²', 'Nutzfläche: ca. 1.200 m²'],
    imageUrl: 'https://picsum.photos/800/600?random=4'
  }
];

export const PARTNERS: Partner[] = [
  { name: 'Partner 1' },
  { name: 'Partner 2' },
  { name: 'Partner 3' },
  { name: 'Partner 4' },
  { name: 'Partner 5' }
];

export const ABOUT_TEXT = `Ayed Real Estate ist ein internationales Unternehmen, das umfassende Dienstleistungen in Architektur und Ingenieurwesen, Planung und Innenarchitektur für neue Wohn- und Gewerbeimmobilien sowie Renovierungs- und Restaurierungsprojekte anbietet.

Unsere Mission ist es, die Erfahrung beim Kauf und Verkauf von Immobilien zu modernisieren und zu verbessern, indem wir einen Geist der Zusammenarbeit, Innovation und Integrität pflegen.`;

export const CONTACT_INFO = {
  address: "Leipziger Platz 15, 10117 Berlin, Germany",
  phone: "+49 30 28619101",
  email: "info@ayedre.de"
};
