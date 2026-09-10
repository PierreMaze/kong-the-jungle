export interface FaqItem {
  question: string
  answer: string
}

/** Contenu placeholder — à valider avec le client avant la 1.0. */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Faut-il réserver pour le restaurant ?',
    answer:
      'La réservation est recommandée, surtout le week-end. Vous pouvez réserver une table directement par téléphone.',
  },
  {
    question: 'Y a-t-il un dress code pour le club ?',
    answer: 'Tenue correcte exigée — pas de tenue de sport ni de sandales. L’équipe se réserve le droit d’entrée.',
  },
  {
    question: 'Quel est l’âge minimum pour entrer au club ?',
    answer: 'L’accès au club est réservé aux personnes majeures, une pièce d’identité pourra être demandée.',
  },
  {
    question: 'Comment réserver un carré ?',
    answer: 'Appelez-nous directement — un formulaire de réservation en ligne arrive prochainement.',
  },
  {
    question: 'Le lieu dispose-t-il d’un parking ?',
    answer: 'Des parkings publics se trouvent à proximité immédiate — les détails seront précisés ici prochainement.',
  },
]
