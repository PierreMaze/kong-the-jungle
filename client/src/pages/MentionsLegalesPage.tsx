import { useEffect } from 'react'
import { PageShell } from '@/layout/PageShell'
import { Footer } from '@/layout/Footer'
import { LegalPage, LegalSection } from '@/features/legal/components/LegalPage'
import { VENUE_ADDRESS_PLACEHOLDER } from '@/features/contact/constants/contact.constants'
import {
  COMPANY_NAME_PLACEHOLDER,
  COMPANY_LEGAL_FORM_PLACEHOLDER,
  COMPANY_CAPITAL_PLACEHOLDER,
  COMPANY_SIRET_PLACEHOLDER,
  COMPANY_RCS_PLACEHOLDER,
  PUBLICATION_DIRECTOR_PLACEHOLDER,
  PRIVACY_CONTACT_EMAIL_PLACEHOLDER,
  HOST_INFO_PLACEHOLDER,
} from '@/features/legal/constants/legal.constants'

function MentionsLegalesPage() {
  useEffect(() => {
    document.title = 'Mentions légales — Kong × The Jungle'
  }, [])

  return (
    <PageShell>
      <LegalPage
        title="Mentions légales"
        updatedAt="21 août 2026"
        sources={[
          {
            label:
              "Loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique — article 6-III (Légifrance)",
            href: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000042031324',
          },
          {
            label: 'Code de la propriété intellectuelle (Légifrance)',
            href: 'https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069414/',
          },
        ]}
      >
        <LegalSection title="Éditeur du site">
          <p>
            Conformément à l'
            <a
              href="https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000042031324"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN)
            </a>
            , les informations suivantes sont communiquées aux utilisateurs du site.
          </p>
          <p>{COMPANY_NAME_PLACEHOLDER}</p>
          <p>Forme juridique : {COMPANY_LEGAL_FORM_PLACEHOLDER}</p>
          <p>Capital social : {COMPANY_CAPITAL_PLACEHOLDER}</p>
          <p>SIRET : {COMPANY_SIRET_PLACEHOLDER}</p>
          <p>RCS : {COMPANY_RCS_PLACEHOLDER}</p>
          <p>Siège social : {VENUE_ADDRESS_PLACEHOLDER}</p>
          <p>Contact : {PRIVACY_CONTACT_EMAIL_PLACEHOLDER}</p>
        </LegalSection>

        <LegalSection title="Directeur de la publication">
          <p>{PUBLICATION_DIRECTOR_PLACEHOLDER}</p>
        </LegalSection>

        <LegalSection title="Hébergement">
          <p>{HOST_INFO_PLACEHOLDER.name}</p>
          <p>{HOST_INFO_PLACEHOLDER.address}</p>
          <p>{HOST_INFO_PLACEHOLDER.phone}</p>
        </LegalSection>

        <LegalSection title="Propriété intellectuelle">
          <p>
            L'ensemble des contenus présents sur ce site (textes, images, logos, vidéos) est protégé par le droit
            d'auteur au sens du{' '}
            <a
              href="https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006069414/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              Code de la propriété intellectuelle
            </a>
            . Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation préalable, est
            interdite.
          </p>
        </LegalSection>

        <LegalSection title="Contenus visuels et intelligence artificielle">
          <p>
            Le logo de l'établissement présent sur ce site a été généré à l'aide d'un outil d'intelligence artificielle.
            L'ensemble des autres visuels (photographies du lieu, des plats, des événements et de l'équipe) sont des
            contenus réels et ne sont pas générés par IA.
          </p>
        </LegalSection>

        <LegalSection title="Limitation de responsabilité">
          <p>
            L'éditeur s'efforce d'assurer l'exactitude des informations diffusées sur ce site, sans garantir leur
            exhaustivité. Les horaires, tarifs et disponibilités sont susceptibles d'évoluer et sont à confirmer
            directement auprès de l'établissement.
          </p>
        </LegalSection>

        <LegalSection title="Contact">
          <p>
            Pour toute question relative à ce site, vous pouvez nous contacter à l'adresse{' '}
            {PRIVACY_CONTACT_EMAIL_PLACEHOLDER}.
          </p>
        </LegalSection>
      </LegalPage>

      <Footer />
    </PageShell>
  )
}

export default MentionsLegalesPage
