// Photos libres de droits (Unsplash), chargées depuis leur CDN.
// Pour les héberger vous-même : téléchargez chaque photo, placez-la dans public/images/
// puis remplacez `base` par '/images/nom-du-fichier.jpg' et passez `selfHosted: true`.
export const PHOTOS = {
  hero: {
    base: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133',
    alt: 'Une médecin souriante échange avec un patient pendant une consultation',
    color: '#c9d6df',
    credit: 'National Cancer Institute',
    page: 'https://unsplash.com/photos/tl447mekwuQ',
  },
  niveau1: {
    base: 'https://images.unsplash.com/photo-1764173039743-c5c503f1a408',
    alt: 'Un conducteur âgé monte dans sa voiture',
    color: '#d8d9b8',
    credit: 'Centre for Ageing Better',
    page: 'https://unsplash.com/photos/aang4D4VMEI',
  },
  niveau2: {
    base: '/images/niveau2-consultation.jpg',
    selfHosted: true,
    position: '50% 45%',
    alt: 'Un médecin souriant remplit le formulaire d\'aptitude en face d\'un chauffeur professionnel',
    color: '#e8e4dc',
  },
  niveau2card: {
    base: '/images/niveau2-chauffeur.jpg',
    selfHosted: true,
    position: '40% 40%',
    alt: 'Un chauffeur professionnel souriant au volant de son camion',
    color: '#b9bec4',
  },
  geneve: {
    base: 'https://images.unsplash.com/photo-1584200463394-bba4b2117e4d',
    alt: 'Vue aérienne de Genève et de son lac',
    color: '#7f9fd0',
    credit: 'Xavier von Erlach',
    page: 'https://unsplash.com/photos/yEsQzAhDKQs',
  },
};

const WIDTHS = [480, 800, 1200, 1600];

export function photoUrl(photo, w, ratio) {
  if (photo.selfHosted) return photo.base;
  const h = Math.round(w / ratio);
  return `${photo.base}?ixlib=rb-4.1.0&auto=format&fm=jpg&q=72&fit=crop&crop=faces,entropy&w=${w}&h=${h}`;
}

export function photoSrcset(photo, ratio) {
  if (photo.selfHosted) return undefined;
  return WIDTHS.map((w) => `${photoUrl(photo, w, ratio)} ${w}w`).join(', ');
}
