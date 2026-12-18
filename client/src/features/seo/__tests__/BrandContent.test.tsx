import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'
import HomePage from '@/pages/HomePage'
import RestaurantPage from '@/pages/RestaurantPage'
import ClubPage from '@/pages/ClubPage'
import MentionsLegalesPage from '@/pages/MentionsLegalesPage'
import ConfidentialitePage from '@/pages/ConfidentialitePage'
import { PAGE_SEO } from '../constants/seo.constants'
import { buildNightClubJsonLd } from '../lib/structuredData'

const OLD_BRAND = /kong|the jungle|\bjungle\b/i

describe.skipIf(!IS_BEFORE_BORDELAIS)('Identité Le Before Bordelais', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        disconnect() {}
      }
    )
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it.each([
    ['accueil', HomePage],
    ['restauration', RestaurantPage],
    ['club', ClubPage],
    ['mentions légales', MentionsLegalesPage],
    ['confidentialité', ConfidentialitePage],
  ])('affiche la page %s sans les anciens noms', (_, Page) => {
    const { container } = render(
      <MemoryRouter>
        <Page />
      </MemoryRouter>
    )
    const content = container.cloneNode(true) as HTMLElement
    content.querySelectorAll('script').forEach((script) => script.remove())
    expect(content.textContent).not.toMatch(OLD_BRAND)
  })

  it('utilise aussi la nouvelle identité dans les métadonnées et les données du club', () => {
    const seoText = Object.values(PAGE_SEO)
      .flatMap(({ title, description }) => [title, description])
      .join(' ')
    const { name, alternateName, description } = buildNightClubJsonLd()
    expect(seoText).not.toMatch(OLD_BRAND)
    expect(JSON.stringify({ name, alternateName, description })).not.toMatch(OLD_BRAND)
  })
})
