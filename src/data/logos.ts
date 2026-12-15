export interface OrganisationLogoAsset {
  name: string;
  logoSrc?: string;
  alt?: string;
  /** Light surfaces host dark-ink / white-bg logos; dark surfaces host light-ink transparent logos */
  surface?: "light" | "dark";
}

/**
 * Official, sourced organisation logo registry.
 * Only authentic official assets are mapped here; organisations without a
 * verified official logo asset fall back cleanly to typographic display.
 */
export const ORGANISATION_LOGOS: Record<string, OrganisationLogoAsset> = {
  "Bombay Dyeing": {
    name: "Bombay Dyeing",
    logoSrc: "/logos/bombay-dyeing.webp",
    alt: "Bombay Dyeing official brand logo",
    surface: "light",
  },
  "Allen Solly": {
    name: "Allen Solly",
    logoSrc: "/logos/allen-solly.webp",
    alt: "Allen Solly official brand logo",
    surface: "light",
  },
  "Peter England": {
    name: "Peter England",
    logoSrc: "/logos/peter-england.svg",
    alt: "Peter England official brand logo",
    surface: "light",
  },
  "PW Institute of Innovation": {
    name: "PW Institute of Innovation",
    logoSrc: "/logos/pw-institute-of-innovation.webp",
    alt: "PW Institute of Innovation official logo",
    surface: "light",
  },
  "Physics Wallah": {
    name: "Physics Wallah",
    logoSrc: "/logos/physics-wallah.svg",
    alt: "Physics Wallah official logo",
    surface: "light",
  },
  "Geberit India": {
    name: "Geberit India",
    logoSrc: "/logos/geberit-india.svg",
    alt: "Geberit official logo",
    surface: "light",
  },
  "Ador Fontech": {
    name: "Ador Fontech",
    logoSrc: "/logos/ador-fontech-historical.webp",
    alt: "Ador Fontech historical official logo",
    surface: "light",
  },
  "iSteel Forever": {
    name: "iSteel Forever",
    logoSrc: "/logos/isteel-logo.webp",
    alt: "iSteel Forever official logo",
    surface: "light",
  },
  NASSCOM: {
    name: "nasscom startups",
    logoSrc: "/logos/nasscom-startups.webp",
    alt: "nasscom startups official logo",
    surface: "light",
  },
  MeitY: {
    name: "MeitY",
    logoSrc: "/logos/meity.svg",
    alt: "Ministry of Electronics and Information Technology official logo",
    surface: "light",
  },
  "Wadhwani Foundation": {
    name: "Wadhwani Foundation",
    logoSrc: "/logos/wadhwani-foundation.webp",
    alt: "Wadhwani Foundation official logo",
    surface: "light",
  },
  "C-CAMP": {
    name: "C-CAMP",
    logoSrc: "/logos/c-camp.webp",
    alt: "C-CAMP (Centre for Cellular and Molecular Platforms) official logo",
    surface: "light",
  },
  "UnLtd India": {
    name: "UnLtd India",
    logoSrc: "/logos/unltd-india.webp",
    alt: "UnLtd India official logo",
    surface: "light",
  },
  "AIC-IIIT Kottayam": {
    name: "AIC-IIIT Kottayam",
    logoSrc: "/logos/aic-iiit-kottayam.webp",
    alt: "AIC-IIIT Kottayam official logo",
    surface: "light",
  },
  "Steinbeis Global Technology Accelerator": {
    name: "Steinbeis Global Technology Accelerator",
    logoSrc: "/logos/steinbeis.svg",
    alt: "Steinbeis official logo",
    surface: "light",
  },
  "TiE Bangalore": {
    name: "TiE Bangalore",
    logoSrc: "/logos/tie-bangalore.webp",
    alt: "TiE Bangalore official logo",
    surface: "light",
  },
  "iTNT Hub": {
    name: "iTNT Hub",
    logoSrc: "/logos/itnt-hub.webp",
    alt: "iTNT Tamilnadu Technology Hub official logo",
    surface: "light",
  },
  "Mount Carmel College": {
    name: "Mount Carmel College",
    logoSrc: "/logos/mount-carmel-college.webp",
    alt: "Mount Carmel College official logo",
    surface: "light",
  },
  "Ramaiah Institute of Management": {
    name: "Ramaiah Institute of Management",
    logoSrc: "/logos/ramaiah-institute-of-management.png",
    alt: "Ramaiah Institute of Management official logo",
    surface: "light",
  },
  "CMS Business School": {
    name: "CMS Business School",
    logoSrc: "/logos/cms-business-school.png",
    alt: "CMS Business School official logo",
    surface: "light",
  },
  "Alliance University": {
    name: "Alliance University",
    logoSrc: "/logos/alliance-university.webp",
    alt: "Alliance University official logo",
    surface: "light",
  },
  "MBA ESG": {
    name: "MBA ESG",
    logoSrc: "/logos/mba-esg.png",
    alt: "MBA ESG official logo",
    surface: "light",
  },
  "University of Kashmir": {
    name: "University of Kashmir",
    logoSrc: "/logos/university-of-kashmir.png",
    alt: "University of Kashmir official logo",
    surface: "light",
  },
  "Indian Institute of Corporate Affairs": {
    name: "Indian Institute of Corporate Affairs",
    logoSrc: "/logos/iica.webp",
    alt: "Indian Institute of Corporate Affairs (IICA) official logo",
    surface: "light",
  },
};
