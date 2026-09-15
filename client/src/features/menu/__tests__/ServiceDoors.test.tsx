import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ServiceDoors } from '../components/ServiceDoors'

describe('ServiceDoors', () => {
  it('n’expose qu’un lien vers la carte par service — la carte elle-même n’est plus cliquable', () => {
    render(<ServiceDoors />)

    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    expect(screen.getByRole('link', { name: /carte de la bodega/i })).toHaveAttribute('href', '#la-bodega')
    expect(screen.getByRole('link', { name: /carte du restaurant/i })).toHaveAttribute('href', '#le-restaurant')
  })

  it('nomme le service et ses horaires dans chaque porte', () => {
    render(<ServiceDoors />)

    expect(screen.getByText('La Bodega')).toBeInTheDocument()
    expect(screen.getByText('Le Restaurant')).toBeInTheDocument()
    // Le libellé du créneau est rendu en pictogramme : il reste exposé via son aria-label.
    for (const label of ['En soirée', 'Déjeuner', 'Dîner']) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    // Le jour vit dans son propre nœud (mis en gras), séparé des heures : on vérifie
    // donc jours et horaires séparément.
    for (const day of ['Mardi au Jeudi', 'Lundi au Vendredi', 'Vendredi au Samedi']) {
      expect(screen.getAllByText(day).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByText(/17h – 00h/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/20h – 00h/).length).toBeGreaterThan(0)
  })
})
