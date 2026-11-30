export const siteNavigation = [
  { label: 'Home', href: '/' },
  { label: 'The villa', href: '/villa/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Ahangama', href: '/ahangama/' },
] as const;

export const stayPlannerHref = '/#booking';

export function getSiteNavigation(pathname: string) {
  const currentPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return siteNavigation.map(({ label, href }) => {
    let current: 'page' | 'location' | undefined;
    if (currentPath === href) current = 'page';
    else if (href !== '/' && currentPath.startsWith(href)) current = 'location';

    return { label, href, current };
  });
}
