import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { OfferSection } from '../components/OfferSection'
import { OFFERS } from '../constants/offer.data'

describe('OfferSection', () => {
  it('rend le titre, les horaires et le CTA tel: de l’offre Bodega', () => {
    render(<OfferSection offer="bodega" index={0} />)

    expect(screen.getByRole('heading', { name: /la bodega/i })).toBeInTheDocument()
    // le libellé d'horaires est découpé autour des séparateurs « · » / « / » — on vérifie les segments
    for (const part of OFFERS.bodega.hoursLabel.split(/ [·/] /)) {
      expect(screen.getByText(part)).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: /réserver à la bodega/i })).toHaveAttribute(
      'href',
      expect.stringMatching(/^tel:/)
    )
  })

  it('ancre la section sur l’identifiant de l’offre', () => {
    const { container } = render(<OfferSection offer="restaurant" index={1} />)
    expect(container.querySelector('section#restaurant')).not.toBeNull()
  })

  it('rend les segments du libellé d’horaires du Restaurant', () => {
    render(<OfferSection offer="restaurant" index={1} />)
    for (const part of OFFERS.restaurant.hoursLabel.split(/ [·/] /)) {
      expect(screen.getByText(part)).toBeInTheDocument()
    }
  })

  it('affiche toutes les catégories de la carte (le bouton mobile ne masque rien sur desktop)', () => {
    render(<OfferSection offer="restaurant" index={1} />)

    for (const category of OFFERS.restaurant.menu) {
      expect(screen.getByRole('heading', { name: category.title })).toBeInTheDocument()
    }
  })

  it('le bouton "Voir toute la carte" bascule aria-expanded', async () => {
    const user = userEvent.setup()
    render(<OfferSection offer="bodega" index={0} />)

    const toggle = screen.getByRole('button', { name: /voir toute la carte bodega/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(within(screen.getByRole('button')).getByText(/replier la carte/i)).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })
})
