import { assets } from "./assets";

export const sponsors = {
  main: {
    id: "sparc",
    name: "SPARC",
    fullName: "Scheme for Promotion of Academic and Research Collaboration",
    role: "Title Sponsor",
    logo: assets.logos.sparc,
    url: null,
  },
  titleSponsors: [
    { id: "moe", name: "Ministry of Education", role: "Title Sponsor", logo: assets.logos.moe, url: null },
  ],
  technicalCoSponsor: {
    id: "ieee",
    name: "IEEE West Bengal",
    logoName: "IEEE Kolkata Section",
    role: "Technical Co-Sponsor",
    statement: "Technically co-sponsored by IEEE West Bengal",
    logo: assets.logos.ieee,
    url: null,
  },
  organizer: {
    id: "nitdgp",
    name: "National Institute of Technology Durgapur",
    role: "Organizing Institute",
    logo: assets.logos.nit,
    url: null,
  },
  others: [],
};
