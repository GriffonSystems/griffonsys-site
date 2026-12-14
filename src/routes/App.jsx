// src/routes/App.jsx
import { Routes, Route, Navigate, useParams } from "react-router-dom"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { Analytics } from "@vercel/analytics/react"
import { Helmet } from "react-helmet"

// ✅ ADD THIS
import ScrollToTop from "../components/ScrollToTop"

// Canonical
import Canonical from "../components/Canonical"

// Main pages
import Home from "./Home"
import Solutions from "./Solutions"
import Contact from "./Contact"
import About from "./About"
import Industries from "./Industries"

// Brand pages
import BrandVerkada from "./BrandVerkada"
import VerkadaChicago from "./VerkadaChicago"
import BrandAvigilon from "./BrandAvigilon"
import AvigilonCloud from "./AvigilonCloud"
import VendorAlta from "./VendorAlta"
import BrandSiklu from "./BrandSiklu"

// Resources
import ResourcesVerkadaVsAvigilon from "./ResourcesVerkadaVsAvigilon"
import Training from "./Training"
import VerkadaNetworkReadiness from "./VerkadaNetworkReadiness"

// Utility pages
import NotFound from "./NotFound"
import ServiceRequest from "./ServiceRequest"

// From The Field
import FromTheField from "./FromTheField"
import WirelessLink from "./WirelessLink"
import ComingSoon from "./ComingSoon"

// Landing Pages
import Manufacturing from "./Manufacturing"
import Municipal from "./Municipal"
import Commercial from "./Commercial"
import Education from "./Education"
import LPR from "./LPR"

// Event Pages
import EventMobileStreetCamera from "./EventMobileStreetCamera"
import EventMobileStreetCameraAdmin from "./EventMobileStreetCameraAdmin"
import VerkadaPlates from "./VerkadaPlates"

// Dynamic SEO Local Pages
import CityPage from "./CityPage"
import { slugify } from "../data/locationPages"

// Old /locations/<city>/<service> URLs → one page per city.
// (Vercel returns a 301 for these before the app loads; this covers in-app navigation.)
function LegacyLocationRedirect() {
  const { city } = useParams()
  return <Navigate to={`/locations/${slugify(city || "")}`} replace />
}

// Service Areas Hub Page
import ServiceAreas from "./ServiceAreas"

export default function App() {
  // ✅ Sitewide LocalBusiness schema (renders on every page)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "SecuritySystemInstallationService",
    name: "Griffon Systems, Inc.",
    url: "https://www.griffonsys.com",
    telephone: "+1-630-607-0346",
    address: {
      "@type": "PostalAddress",
      streetAddress: "650 West Grand Ave #206",
      addressLocality: "Elmhurst",
      addressRegion: "IL",
      postalCode: "60126",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Illinois" },
      { "@type": "City", name: "Chicago" },
      { "@type": "AdministrativeArea", name: "Chicagoland" },
    ],
    sameAs: [
      "https://www.facebook.com/profile.php?id=100077685937256",
      "https://www.linkedin.com/company/2297390",
      "https://www.youtube.com/@paulgref",
    ],
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ✅ Sitewide JSON-LD */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>

      <Nav />
      <Canonical />

      {/* ✅ ADD THIS */}
      <ScrollToTop />

      <Routes>
        {/* Main pages */}
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Landing Pages */}
        <Route path="/manufacturing" element={<Manufacturing />} />
        <Route path="/municipal" element={<Municipal />} />
        <Route path="/commercial" element={<Commercial />} />
        <Route path="/education" element={<Education />} />
        <Route path="/lpr" element={<LPR />} />

        {/* Event Pages */}
        <Route
          path="/events/mobile-street-camera-lunch"
          element={<EventMobileStreetCamera />}
        />
        <Route
          path="/events/mobile-street-camera-lunch/admin"
          element={<EventMobileStreetCameraAdmin />}
        />
        <Route
          path="/admin/verkada-plates"
          element={<VerkadaPlates />}
        />

        {/* Service */}
        <Route path="/service" element={<ServiceRequest />} />

        {/* Service Areas */}
        <Route path="/serviceareas" element={<ServiceAreas />} />

        {/* Resources */}
        <Route
          path="/resources/verkada-vs-avigilon"
          element={<ResourcesVerkadaVsAvigilon />}
        />
        <Route path="/resources/training" element={<Training />} />
        <Route
          path="/resources/verkada-network-readiness"
          element={<VerkadaNetworkReadiness />}
        />

        {/* Brand pages */}
        <Route path="/brands/verkada" element={<BrandVerkada />} />
        <Route path="/verkada-installer-chicago" element={<VerkadaChicago />} />
        <Route path="/brands/avigilon" element={<BrandAvigilon />} />
        <Route path="/brands/avigilon-cloud" element={<AvigilonCloud />} />
        <Route path="/brands/alta" element={<VendorAlta />} />
        <Route path="/brands/siklu" element={<BrandSiklu />} />

        {/* From the Field */}
        <Route path="/from-the-field" element={<FromTheField />} />
        <Route path="/from-the-field/wireless-link" element={<WirelessLink />} />
        <Route path="/from-the-field/avigilon-factory" element={<ComingSoon />} />
        <Route path="/from-the-field/municipal" element={<ComingSoon />} />

        {/* Location pages: one per city */}
        <Route path="/locations/:city" element={<CityPage />} />
        <Route path="/locations/:city/:service" element={<LegacyLocationRedirect />} />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <Analytics />
    </div>
  )
}
