import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '../components/Hero'

describe('Hero', () => {
  it('affiche le CTA tel: de réservation de table pour le thème restaurant', () => {
    render(<Hero theme="restaurant" />)

    const cta = screen.getByRole('link', { name: /réserver une table/i })
    expect(cta).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })

  it('affiche le CTA tel: pour la réservation de carré en thème club', () => {
    render(<Hero theme="club" />)

    const cta = screen.getByRole('link', { name: /réserver un carré/i })
    expect(cta).toHaveAttribute('href', expect.stringMatching(/^tel:/))
  })
})
