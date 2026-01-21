export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Properties', href: '#properties' },
  { label: 'Investment', href: '#investment' },
  { label: 'About', href: '#about' },
];

export const FEATURED_PROPERTIES = [
  {
    id: 1,
    title: 'Negenborn Residence',
    location: 'Negenborn, Lower Saxony',
    price: 'Contact for Price',
    specs: { beds: 4, baths: 2, sqft: '148 m²' },
    image: '/projects/negenborn.jpg',
    tag: 'Residential'
  },
  {
    id: 2,
    title: 'Feldberg Pool House',
    location: 'Feldberger Seenlandschaft',
    price: 'Contact for Price',
    specs: { beds: 4, baths: 3, sqft: '267 m²' },
    image: '/projects/feldberg.jpg',
    tag: 'Luxury'
  },
  {
    id: 3,
    title: 'Seehausen Station',
    location: 'Oberuckersee, Brandenburg',
    price: 'Contact for Price',
    specs: { beds: 0, baths: 0, sqft: '11,150 m² plot' },
    image: '/projects/seehausen.jpg',
    tag: 'Commercial'
  },
  {
    id: 4,
    title: 'Deutleben Workshop',
    location: 'Deutleben, Wettin-Löbejün',
    price: 'Contact for Price',
    specs: { beds: 0, baths: 0, sqft: '9,332 m² plot' },
    image: '/projects/deutleben.jpg',
    tag: 'Industrial'
  }
];

export const CONTENT = {
  hero: {
    title: "We Design, Build & Renovate.",
    subtitle: "Ayed Real Estate is an international company offering comprehensive services in architecture, engineering, planning, and interior design for new residential and commercial properties.",
  },
  collections: {
    planning: {
      title: "Planning & Design",
      description: "From concept to completion, our team of architects and designers guides you through the process.",
      image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop"
    },
    renovation: {
      title: "Renovation",
      description: "Expert repair, renovation, and restoration services for residential and commercial buildings.",
      image: "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?q=80&w=1974&auto=format&fit=crop"
    },
    drywall: {
      title: "Drywall Services",
      description: "Professional installation, repair, and finishing for all your drywall needs.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
    },
    demolition: {
      title: "Demolition",
      description: "Safe and timely demolition services for residential and commercial sites.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
    }
  }
};
