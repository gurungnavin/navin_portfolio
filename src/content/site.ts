export const siteConfig = {
  name: "Navin Gurung",
  role: "Software Engineer",
  description: 
    "Navin Gurung is a software engineer in Tokyo building web and mobile apps end to end with Next.js, React Native and FastAPI.",
  // Set to true to bring the blog back: home section, menu link, sitemap and search indexing.
  showBlog: false as boolean,
  url: "https://navingurung.com",
  socials: {
    github: "https://github.com/gurungnavin",
    linkedin: "https://www.linkedin.com/in/navin-gurung-9021611b3/",
    tiktok: "https://www.tiktok.com/@lessbutbetter553",
    email: "navingurung865@gmail.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;

type SectionId = "about" | "skills" | "work" | "blog" | "contact";

const sections: { id: SectionId; href: string }[] = [
  { id: "about", href: "/#about" },
  { id: "skills", href: "/#skills" },
  { id: "work", href: "/#work" },
  { id: "blog", href: "/blog" },
  { id: "contact", href: "/#contact" },
];

// The one source for the menu and the section numbers on the page, in page order.
export const navLinks = sections
  .filter(({ id }) => id !== "blog" || siteConfig.showBlog)
  .map(({ id, href }, i) => ({
    id,
    href,
    label: id,
    num: String(i + 1).padStart(2, "0"),
  }));

// For example "01 / ABOUT".
export function sectionLabel(id: SectionId): string {
  const link = navLinks.find((l) => l.id === id);
  return link ? `${link.num} / ${link.label.toUpperCase()}` : "";
}
