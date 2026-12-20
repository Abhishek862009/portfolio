import type { Metadata } from 'next';

// Gives a page its own link-preview (Open Graph) tags: the right title, description and address.
// Without this, a page inherits the home page's address, and shared links show the wrong page.
// The preview image itself comes from app/opengraph-image.png.
export function withOg(m: Metadata, path: string): Metadata {
  const t = m.title;
  const title =
    typeof t === 'string'
      ? `${t} | Arvish Infotech`
      : t && typeof t === 'object' && 'absolute' in t && typeof t.absolute === 'string'
        ? t.absolute
        : 'Arvish Infotech';
  return {
    ...m,
    openGraph: {
      type: 'website',
      siteName: 'Arvish Infotech',
      locale: 'en_IN',
      url: path,
      title,
      description: typeof m.description === 'string' ? m.description : undefined,
    },
  };
}
