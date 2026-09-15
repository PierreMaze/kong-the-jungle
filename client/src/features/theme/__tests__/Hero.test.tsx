import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '../components/Hero'

describe('Hero', () => {
  it('affiche le CTA tel: de réservation pour le thème restaurant', () => {
    render(<Hero theme="restaurant" />)

    const cta = screen.getByRole('link', { name: /^réserver$/i })
    expect(cta).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })

  it('porte le CTA de réservation et l’ancre de descente — pas d’accès direct aux services', () => {
    render(<Hero theme="restaurant" />)

    expect(screen.getAllByRole('link')).toHaveLength(2)
    expect(screen.getByRole('link', { name: /découvrir/i })).toHaveAttribute('href', '#decouvrir')
  })

  it('pointe l’ancre de descente vers la section expérience en thème club', () => {
    render(<Hero theme="club" />)

    expect(screen.getByRole('link', { name: /découvrir/i })).toHaveAttribute('href', '#experience')
  })

  it('affiche le CTA tel: pour la réservation de carré en thème club', () => {
    render(<Hero theme="club" />)

    const cta = screen.getByRole('link', { name: /réserver un carré/i })
    expect(cta).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })

  it('ne montre pas les ancres Bodega/Restaurant en thème club', () => {
    render(<Hero theme="club" />)

    expect(screen.queryByRole('link', { name: /voir la bodega/i })).not.toBeInTheDocument()
  })
})
