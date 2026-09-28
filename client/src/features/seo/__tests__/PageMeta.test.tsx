import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FAQ_ITEMS } from '@/features/landing/constants/faq.data'
import { PageMeta } from '../components/PageMeta'
import { PAGE_SEO } from '../constants/seo.constants'
import { buildFaqPageJsonLd, buildRestaurantJsonLd, toJsonLdGraph } from '../lib/structuredData'

describe('PageMeta', () => {
  it('remonte le titre, la description et le canonical de la route dans le <head>', () => {
    render(<PageMeta route="/club" />)

    expect(document.title).toBe(PAGE_SEO['/club'].title)
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      PAGE_SEO['/club'].description
    )
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://kongxthejungle.fr/club'
    )
  })

  it('injecte un JSON-LD valide et échappe les chevrons', () => {
    const jsonLd = toJsonLdGraph({ '@type': 'Thing', name: '</script><b>' })
    const { container } = render(<PageMeta route="/" jsonLd={jsonLd} />)

    const script = container.querySelector('script[type="application/ld+json"]')
    expect(script?.innerHTML).not.toContain('</script>')
    expect(JSON.parse(script?.textContent ?? '')).toEqual(jsonLd)
  })
})

describe('structuredData', () => {
  it('reprend chaque question de la FAQ affichée', () => {
    const faq = buildFaqPageJsonLd(FAQ_ITEMS) as { mainEntity: { name: string }[] }

    expect(faq.mainEntity.map((q) => q.name)).toEqual(FAQ_ITEMS.map((item) => item.question))
  })

  it('décompose l’adresse du lieu pour le restaurant', () => {
    expect(buildRestaurantJsonLd().address).toMatchObject({
      streetAddress: '11 Rue des Satellites',
      postalCode: '33185',
      addressLocality: 'Le Haillan',
      addressCountry: 'FR',
    })
  })
})
