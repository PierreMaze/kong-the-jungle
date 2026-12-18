import { IS_BEFORE_BORDELAIS, SITE_BRAND } from '@/constants/siteBrand'

/** Raison sociale de l'établissement — placeholder en attendant l'immatriculation définitive. */
export const COMPANY_NAME_PLACEHOLDER = `${SITE_BRAND.name} (dénomination sociale à confirmer)`

/** Forme juridique — placeholder en attendant le statut définitif de la structure. */
export const COMPANY_LEGAL_FORM_PLACEHOLDER = 'SAS (à confirmer)'

/** Capital social — placeholder en attendant l'immatriculation définitive. */
export const COMPANY_CAPITAL_PLACEHOLDER = 'à définir'

/** SIRET — placeholder en attendant l'immatriculation définitive. */
export const COMPANY_SIRET_PLACEHOLDER = 'à définir'

/** RCS — placeholder en attendant l'immatriculation définitive. */
export const COMPANY_RCS_PLACEHOLDER = 'à définir'

/** Nom du directeur de la publication — placeholder en attendant confirmation. */
export const PUBLICATION_DIRECTOR_PLACEHOLDER = 'à définir'

/** Adresse email de contact pour les questions RGPD / vie privée — placeholder en attendant une adresse dédiée. */
export const PRIVACY_CONTACT_EMAIL_PLACEHOLDER =
  import.meta.env.VITE_PRIVACY_CONTACT_EMAIL || (IS_BEFORE_BORDELAIS ? 'à définir' : 'contact@kongxthejungle.fr')

export interface HostInfo {
  name: string
  address: string
  phone: string
}

/** Coordonnées de l'hébergeur — à renseigner une fois le choix d'hébergement (Cloudflare, Vercel...) validé. */
export const HOST_INFO_PLACEHOLDER: HostInfo = {
  name: 'à définir',
  address: 'à définir',
  phone: 'à définir',
}
