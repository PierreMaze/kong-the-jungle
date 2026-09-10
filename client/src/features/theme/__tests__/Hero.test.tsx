import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '../components/Hero'

describe('Hero', () => {
  it('affiche le CTA tel: de réservation pour le thème restaurant', () => {
    render(<Hero theme="restaurant" />)

    const cta = screen.getByRole('link', { name: /^réserver$/i })
    expect(cta).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })

  it('propose les ancres vers La Bodega et Le Restaurant en thème restaurant', () => {
    render(<Hero theme="restaurant" />)

    expect(screen.getByRole('link', { name: /voir la bodega/i })).toHaveAttribute('href', '#bodega')
    expect(screen.getByRole('link', { name: /voir le restaurant/i })).toHaveAttribute('href', '#restaurant')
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
