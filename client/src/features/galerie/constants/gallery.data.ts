export interface GalleryPhoto {
  src: string
  alt: string
  width: number
  height: number
}

export const RESTAURANT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/img/bodega-salle-1.jpeg',
    alt: 'Salle de La Bodega, mur végétal noir éclairé à l’or, banquettes en velours',
    width: 1086,
    height: 1448,
  },
  {
    src: '/img/bodega-salle-2.jpeg',
    alt: 'La Bodega, éclairage tamisé et feuillage suspendu au-dessus des tables',
    width: 1086,
    height: 1448,
  },
]

export const CLUB_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/img/canape-suspendu-1.jpeg',
    alt: 'Canapé suspendu Kong The Jungle devant un mur de fleurs et néon rose',
    width: 543,
    height: 724,
  },
  {
    src: '/img/canape-suspendu-2.jpeg',
    alt: 'Vue rapprochée du canapé suspendu et de l’escalier du club',
    width: 543,
    height: 724,
  },
]
