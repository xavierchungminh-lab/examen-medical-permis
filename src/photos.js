// Photos libres de droits (Unsplash), chargées depuis leur CDN.
// Pour les héberger vous-même : téléchargez chaque photo, placez-la dans public/images/
// puis remplacez `base` par '/images/nom-du-fichier.jpg' et passez `selfHosted: true`.
export const PHOTOS = {
  hero: {
    base: '/images/niveau2-consultation.jpg',
    selfHosted: true,
    position: '50% 45%',
    alt: 'Un médecin souriant remplit le formulaire d\'aptitude à la conduite en face de son patient',
    color: '#e8e4dc',
  },
  niveau1: {
    base: '/images/niveau1-conductrice.jpg',
    selfHosted: true,
    position: '50% 25%',
    alt: 'Une conductrice âgée sourit, ses clés de voiture à la main, devant sa voiture',
    color: '#c9c3b8',
  },
  niveau2: {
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
