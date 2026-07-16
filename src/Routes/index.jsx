import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import Stats from '../Pages/stats.jsx'
import Home from '../Pages/home.jsx'
import Map from '../Pages/map.jsx'
import AppLayout from '../Layout/AppLayout.jsx'
import { GpsProvider } from '../Context/GpsContext.jsx'
export default function AppRoutes({ location }) {
  return (
    <GpsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="/map" element={<Map />} />
            <Route path="/stats" element={<Stats />} />
          </Route>
        </Routes>

      </BrowserRouter>
    </GpsProvider>
  )
}