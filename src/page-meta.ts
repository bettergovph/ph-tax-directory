export const SITE_NAME = 'PH Tax Directory';
const origin = 'https://taxdirectory.bettergov.ph';
const image = 'https://bettergov.ph/logos/jpg/BetterGov_Vertical-White.jpg';

/** Title, description, canonical URL and social preview tags for one page. */
export function pageMeta(title: string, description: string, path: string) {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const url = origin + path;
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: url },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:image', content: image },
    { property: 'og:image:type', content: 'image/jpeg' },
    { property: 'og:image:width', content: '768' },
    { property: 'og:image:height', content: '768' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: description },
  ];
}
