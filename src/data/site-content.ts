export const navigation = [
  { key: "about", label: "About", href: "/#about" },
  { key: "membership", label: "Membership", href: "/#membership" },
  { key: "sponsorship", label: "Sponsorship", href: "/#sponsorship" },
  { key: "events", label: "Events", href: "/#events" },
  { key: "networking", label: "Networking", href: "/#networking" },
] as const;

export const stats = [
  { value: "Schaffhausen", label: "Base in Switzerland" },
  { value: "Cultural", label: "Business exchange" },
  { value: "Members", label: "Swiss & Kazakh network" },
  { value: "Events", label: "Curated community gatherings" },
];

export const communityPillars = [
  {
    title: "Business matchmaking",
    description:
      "We connect founders, executives, and professionals who want to build real commercial opportunities across Switzerland and Kazakhstan.",
  },
  {
    title: "Cultural connection",
    description:
      "Our institute creates a trusted platform for cultural exchange, diaspora engagement, and meaningful local relationships.",
  },
  {
    title: "Community leadership",
    description:
      "From networking breakfasts to partner events, we help members create visibility, partnerships, and long-term trust.",
  },
  {
    title: "Strategic visibility",
    description:
      "Members gain access to curated introductions, thought leadership moments, and opportunities that support growth in both markets.",
  },
];

export const memberships = [
  {
    name: "Supporter",
    price: "CHF 180",
    description: "For individuals beginning to connect with the Swiss-Kazakh community.",
    features: ["Event invitations", "Community newsletter", "Member directory access"],
    cta: "Join as Supporter",
    featured: false,
  },
  {
    name: "Business Member",
    price: "CHF 390",
    description: "Designed for professionals and entrepreneurs building cross-border opportunities.",
    features: ["Priority event access", "Business networking", "Member introductions"],
    cta: "JOIN US",
    featured: true,
  },
  {
    name: "Corporate Partner",
    price: "CHF 1,250",
    description: "For organizations seeking sustained visibility and strategic partnership in Switzerland.",
    features: ["Brand visibility", "Executive networking", "Sponsorship opportunities"],
    cta: "Partner with Us",
    featured: false,
  },
];

export const events = [
  {
    date: "12 Feb 2027",
    title: "Kazakh Business Forum",
    location: "Schaffhausen",
    description: "A strategic forum for Swiss and Kazakh companies exploring trade, investment, and partnership opportunities.",
  },
  {
    date: "08 Mar 2027",
    title: "Cultural Evening: Voices of Kazakhstan",
    location: "Zurich",
    description: "An evening of music, conversations, and cultural exchange designed to bring communities closer together.",
  },
  {
    date: "18 Apr 2027",
    title: "Member Networking Dinner",
    location: "Basel",
    description: "A curated business dinner connecting founders, advisors, and decision-makers with shared interests.",
  },
];

export const contactDetails = {
  email: "hello@swisskazakhcenter.ch",
  phone: "+41 52 000 00 00",
  address: "Schaffhausen, Switzerland",
};
