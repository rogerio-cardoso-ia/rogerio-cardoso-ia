// The two blocks of the side menu, in order. Labels are what readers see (Portuguese).
export type NavItem = { href: string; label: string };

export const navMain: NavItem[] = [
  { href: "/", label: "Início" },
  { href: "/trilha", label: "Minha trilha" },
  { href: "/ranking", label: "Ranking" },
  { href: "/contribuir", label: "Contribuir" },
];

export const navContent: NavItem[] = [
  { href: "/skills", label: "Skills" },
  { href: "/laboratorio", label: "Laboratório" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/ecossistema", label: "Ecossistema" },
  { href: "/artigos", label: "Todos os artigos" },
];

/** True when `href` is the current page or a parent section of it. */
export function isCurrent(href: string, pathname: string): boolean {
  const path = pathname.replace(/\/$/, "") || "/";
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
}
