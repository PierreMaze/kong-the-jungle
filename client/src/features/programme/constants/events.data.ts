export interface ClubEvent {
  id: string
  dayLabel: string
  title: string
  description: string
  tags: string[]
  priceLabel: string
  imageSrc: string
  imageAlt: string
}

export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: 'jeudi',
    dayLabel: 'Jeudi',
    title: 'Jungle Session',
    description: 'DJs résidents, ambiance électro chic pour lancer le week-end en douceur.',
    tags: ['Dès minuit', 'DJs résidents'],
    priceLabel: 'Entrée libre',
    imageSrc: '/img/canape-suspendu-1.jpeg',
    imageAlt: 'Canapé suspendu Kong The Jungle devant un mur de fleurs et néon rose',
  },
  {
    id: 'vendredi-samedi',
    dayLabel: 'Vendredi · Samedi',
    title: 'Les Grandes Soirées',
    description: 'Dancefloor bondé, sets énergiques et ambiance qui monte jusqu’au bout de la nuit.',
    tags: ['Dès minuit', 'Jusqu’à 5h', 'Carrés VIP'],
    priceLabel: '20€ avec conso.',
    imageSrc: '/img/canape-suspendu-2.jpeg',
    imageAlt: 'Vue rapprochée du canapé suspendu et de l’escalier du club',
  },
]
