/**
 * @param {string} pathname
 * @param {URL} site
 */
export function pageUrl(pathname, site) {
  const path = pathname.replace(/^\/+|\/+$/g, '');
  return new URL(path ? `/${path}/` : '/', site).href;
}
