// src/routes/CityPage.jsx
// One page per town: /locations/:city
// Covers every service for that town (cameras, access control, Verkada,
// Avigilon, wireless) instead of five near-identical pages.
import React from "react"
import { useParams, Link, Navigate } from "react-router-dom"
import { Helmet } from "react-helmet"
import { findCity } from "../data/locationPages"

const OFFICE = {
  "@type": "PostalAddress",
  streetAddress: "650 West Grand Ave #206",
  addressLocality: "Elmhurst",
  addressRegion: "IL",
  postalCode: "60126",
  addressCountry: "US",
}

export default function CityPage() {
  const { city: citySlug } = useParams()
  const c = findCity(citySlug)

  if (!c) {
    return (
      <main className="container py-20">
        <Helmet>
          <title>Page Not Found | Griffon Systems</title>
          <meta name="robots" content="noindex,follow" />
        </Helmet>
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-6">We don't have a page for that location yet.</p>
        <Link to="/serviceareas" className="text-blue-600 underline">
          View all service areas →
        </Link>
      </main>
    )
  }

  const { city, label, isNeighborhood, notes, slug } = c
  if (citySlug !== slug) return <Navigate to={`/locations/${slug}`} replace />
  const where = isNeighborhood ? `Chicago's ${city} neighborhood` : label
  const title = `Security Cameras, Access Control & Verkada Installer in ${label} | Griffon Systems`
  const description = `Griffon Systems designs, installs and supports Verkada and Avigilon security cameras and access control in ${label}. Local Chicagoland team based in Elmhurst — no subcontractors.`
  const pageUrl = `https://griffonsys.com/locations/${slug}`
  const ogImage = "https://griffonsys.com/images/og/griffon-building.jpg"

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Security camera and access control installation in ${label}`,
    serviceType: [
      "Security camera installation",
      "Access control installation",
      "Verkada installation",
      "Avigilon installation",
    ],
    description,
    areaServed: {
      "@type": "Place",
      name: label,
      address: {
        "@type": "PostalAddress",
        addressLocality: isNeighborhood ? "Chicago" : city,
        addressRegion: "IL",
        addressCountry: "US",
      },
    },
    provider: {
      "@type": "LocalBusiness",
      name: "Griffon Systems, Inc.",
      url: "https://griffonsys.com/",
      telephone: "+16306070346",
      address: OFFICE,
    },
    url: pageUrl,
  }

  const services = [
    {
      h: `Verkada installer in ${city}`,
      p: `Griffon is an authorized Verkada partner. We install Verkada's cloud-managed cameras, access control and intercoms in ${where} — no on-site NVR servers, and everything is managed from one Verkada Command dashboard. Public-sector buyers can purchase Verkada through the OMNIA Partners cooperative contract.`,
      link: "/brands/verkada",
      linkText: "Verkada systems we install →",
    },
    {
      h: `Avigilon dealer in ${city}`,
      p: `For sites that need local storage, air-gapped networks or evidence-grade video, we've installed and serviced Avigilon (Motorola Solutions) systems for over 15 years — including Avigilon Unity and Avigilon Alta cloud access control.`,
      link: "/brands/avigilon",
      linkText: "Avigilon systems we install →",
    },
    {
      h: `Access control in ${city}`,
      p: `Card, mobile and PIN door access for offices, schools, municipal buildings and industrial sites. We migrate older systems to Verkada or Avigilon Alta without ripping out working hardware where it can be reused.`,
      link: "/brands/alta",
      linkText: "Cloud access control →",
    },
    {
      h: `Wireless links between buildings`,
      p: `When trenching fiber to a parking lot, park or second building isn't practical, we connect cameras with Siklu point-to-point and multipoint wireless.`,
      link: "/brands/siklu",
      linkText: "Siklu wireless backhaul →",
    },
  ]

  const sectors = [
    { name: "K-12 schools", to: "/education" },
    { name: "Municipal & police", to: "/municipal" },
    { name: "Manufacturing & warehouses", to: "/manufacturing" },
    { name: "Commercial & offices", to: "/commercial" },
    { name: "License plate recognition", to: "/lpr" },
  ]

  return (
    <main className="container py-16">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Helmet>

      <h1 className="text-4xl font-bold mb-4">
        Security Cameras & Access Control in {label}
      </h1>
      <p className="text-lg text-gray-700 max-w-3xl mb-8 leading-relaxed">
        Griffon Systems designs, installs and supports video surveillance and access control for
        schools, municipalities, police departments and businesses in {where}. Our team works out
        of Elmhurst and does every install in-house — no subcontractors.
      </p>

      {notes.length > 0 && (
        <section className="bg-gray-50 border border-gray-200 rounded-2xl p-6 max-w-3xl mb-10">
          <h2 className="text-2xl font-semibold mb-3">Our work in {city}</h2>
          {notes.map((n, i) => (
            <p key={i} className="text-gray-700 mb-2">{n}</p>
          ))}
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mb-12">
        {services.map((s) => (
          <section key={s.h} className="border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-2">{s.h}</h2>
            <p className="text-gray-700 mb-3">{s.p}</p>
            <Link to={s.link} className="text-blue-600 hover:text-blue-800 underline">
              {s.linkText}
            </Link>
          </section>
        ))}
      </div>

      <section className="max-w-3xl mb-12">
        <h2 className="text-2xl font-semibold mb-3">Who we work with in {city}</h2>
        <ul className="flex flex-wrap gap-3">
          {sectors.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                className="inline-block border border-blue-200 bg-blue-50 text-blue-800 rounded-full px-4 py-1 hover:bg-blue-100"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-gray-700 mt-4">
          Not sure whether Verkada or Avigilon fits your site?{" "}
          <Link to="/resources/verkada-vs-avigilon" className="text-blue-600 underline">
            Read our Verkada vs. Avigilon comparison
          </Link>
          .
        </p>
      </section>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 max-w-2xl mb-12">
        <h2 className="text-2xl font-semibold mb-4">Get a quote for your {city} site</h2>
        <p className="text-gray-700 mb-6">
          Call <a href="tel:+16306070346" className="underline">630-607-0346</a> or send us the
          details. We'll walk the site, design the system and handle installation, training and
          support.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/contact" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Request a Quote
          </Link>
          <Link to="/service" className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900">
            Start a Service Ticket
          </Link>
        </div>
      </div>

      <Link to="/serviceareas" className="text-blue-600 underline">
        All Chicagoland service areas →
      </Link>
    </main>
  )
}
