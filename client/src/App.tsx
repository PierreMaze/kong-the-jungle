import { Routes, Route } from 'react-router'
import HomePage from '@/pages/HomePage'
import RestaurantPage from '@/pages/RestaurantPage'
import ClubPage from '@/pages/ClubPage'
import MentionsLegalesPage from '@/pages/MentionsLegalesPage'
import ConfidentialitePage from '@/pages/ConfidentialitePage'
import ScrollToTop from '@/layout/ScrollToTop'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="restauration" element={<RestaurantPage />} />
        <Route path="club" element={<ClubPage />} />
        <Route path="mentions-legales" element={<MentionsLegalesPage />} />
        <Route path="confidentialite" element={<ConfidentialitePage />} />
      </Routes>
    </>
  )
}

export default App
