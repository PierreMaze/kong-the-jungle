import { useEffect } from 'react'
import { PageShell } from '@/layout/PageShell'
import { Footer } from '@/layout/Footer'
import { LegalPage, LegalSection } from '@/features/legal/components/LegalPage'
import { COMPANY_NAME_PLACEHOLDER, PRIVACY_CONTACT_EMAIL_PLACEHOLDER } from '@/features/legal/constants/legal.constants'

function ConfidentialitePage() {
  useEffect(() => {
    document.title = 'Politique de confidentialité — Kong × The Jungle'
  }, [])

  return (
    <PageShell>
      <LegalPage
        title="Politique de confidentialité"
        updatedAt="21 août 2026"
        sources={[
          {
            label: 'Règlement (UE) 2016/679 (RGPD) — texte intégral (EUR-Lex)',
            href: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32016R0679',
          },
          {
            label:
              "Loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés (Légifrance)",
            href: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460',
          },
          {
            label: 'CNIL — Cookies et traceurs : règles et solutions de mise en conformité',
            href: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-se-mettre-en-conformite',
          },
          { label: 'CNIL — Déposer une plainte', href: 'https://www.cnil.fr/fr/plaintes' },
        ]}
      >
        <LegalSection title="Qui traite vos données">
          <p>
            {COMPANY_NAME_PLACEHOLDER} est responsable du traitement des données personnelles collectées sur ce site,
            dans le cadre du{' '}
            <a
              href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32016R0679"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              règlement général sur la protection des données (RGPD — règlement (UE) 2016/679)
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection title="Données collectées">
          <p>
            Lorsque vous utilisez le formulaire de contact ou de demande de réservation (carré, événement), nous
            collectons : votre nom, votre adresse email, votre numéro de téléphone, ainsi que les informations relatives
            à votre demande (date souhaitée, nombre de personnes, formule).
          </p>
        </LegalSection>

        <LegalSection title="Finalité et base légale">
          <p>
            Ces données sont utilisées exclusivement pour traiter votre demande de contact ou de réservation, et vous
            recontacter à ce sujet. Le traitement repose sur l'intérêt légitime de l'établissement à répondre aux
            demandes qui lui sont adressées, au sens de l'
            <a
              href="https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32016R0679#d1e2051-1-1"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              article 6.1.f du RGPD
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection title="Destinataires des données">
          <p>
            Vos données sont accessibles à l'équipe de {COMPANY_NAME_PLACEHOLDER} en charge du traitement des
            réservations. Elles peuvent également être traitées par nos prestataires techniques (hébergement de base de
            données, envoi d'emails transactionnels), qui agissent en tant que sous-traitants et n'utilisent ces données
            à aucune autre fin.
          </p>
        </LegalSection>

        <LegalSection title="Durée de conservation">
          <p>
            Les données liées à une demande de contact ou de réservation sont conservées le temps nécessaire à son
            traitement, puis pendant une durée maximale de 3 ans à compter du dernier contact, à des fins de suivi
            commercial, sauf demande de suppression anticipée de votre part.
          </p>
        </LegalSection>

        <LegalSection title="Cookies">
          <p>
            Ce site n'utilise que des cookies strictement nécessaires à son fonctionnement technique, dispensés de
            consentement au sens des recommandations de la{' '}
            <a
              href="https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-se-mettre-en-conformite"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              CNIL sur les cookies et traceurs
            </a>
            . Aucun cookie de mesure d'audience ou de publicité n'est déposé à ce jour.
          </p>
        </LegalSection>

        <LegalSection title="Vos droits">
          <p>
            Conformément aux{' '}
            <a
              href="https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32016R0679#d1e2400-1-1"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              articles 15 à 21 du RGPD
            </a>
            , vous disposez d'un droit d'accès, de rectification, d'effacement et de limitation du traitement de vos
            données, ainsi que d'un droit d'opposition. Pour exercer ces droits, contactez-nous à l'adresse{' '}
            {PRIVACY_CONTACT_EMAIL_PLACEHOLDER}. Vous disposez également du droit d'introduire une réclamation auprès de
            la{' '}
            <a
              href="https://www.cnil.fr/fr/plaintes"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-zinc-100"
            >
              CNIL
            </a>
            .
          </p>
        </LegalSection>
      </LegalPage>

      <Footer />
    </PageShell>
  )
}

export default ConfidentialitePage
