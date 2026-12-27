export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export const PLACEMENT_TEST_URL = "/courses#placement-test";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Trainings", href: "/courses" },
  { label: "Enterprise Solutions", href: "/corporate" },
  { label: "About Us", href: "/about-juneethconsulting" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "FAQs", href: "/frequently-asked-questions" },
  { label: "SAFe Insights | Blogs", href: "/blog/agile-transformation" },
  { label: "Free Webinar", href: "/free-webinar-pbql" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about-juneethconsulting" },
      { label: "Mission & Values", href: "/our-mission-values" },
      { label: "Course Reviews", href: "/course-reviews" },
      { label: "SAFe Insights | Blogs", href: "/blog/agile-transformation" },
    ],
  },
  {
    heading: "Training",
    links: [
      { label: "SAFe Certification Courses", href: "/collection/safe-certification-courses" },
      { label: "Enterprise Solutions", href: "/corporate" },
      { label: "Early Bird Offers", href: "/early-bird-offer" },
      { label: "Free Webinar", href: "/free-webinar-pbql" },
    ],
  },
  {
    heading: "Support & Legal",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/frequently-asked-questions" },
      { label: "Datenschutzerklärung (DE)", href: "/datenschutzerklarung" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Widerrufsbelehrung (DE)", href: "/widerrufsbelehrung" },
      { label: "AGB (DE)", href: "/agb" },
    ],
  },
];
