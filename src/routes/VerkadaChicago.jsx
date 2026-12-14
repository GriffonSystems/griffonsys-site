// src/routes/VerkadaChicago.jsx
// Local landing page targeting "Verkada installer Chicago" / "Verkada dealer Chicago".
// Project cards are anonymized until clients approve being named — swap in names/photos later.
import React from "react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet"

const pageUrl = "https://griffonsys.com/verkada-installer-chicago"
const ogImage = "https://griffonsys.com/img/real/verkada-hero.jpg"
const title = "Verkada Installer Chicago | Verkada Partner & Integrator | Griffon Systems"
const description =
  "Chicagoland Verkada installer for schools, municipalities, police and businesses. Cameras, access control, intercom and air quality sensors — designed, installed and supported from Elmhurst, IL. Available through the OMNIA Partners contract."

const projects = [
  {
    // TODO: replace with client name + photo once approved
    tag: "Police Department · West Suburbs",
    title: "Phased Verkada camera upgrade",
    text: "Replacing the oldest cameras first while bringing still-serviceable cameras into the same Verkada Command organization with Command Connector — one dashboard, no forklift replacement.",
  },
  {
    tag: "School District · Southwest Suburbs",
    title: "District-wide access control migration",
    text: "Planning a move from a legacy Mercury-based access control system to Verkada Access across 26 sites and hundreds of doors, phased building by building to keep schools open and secure during cutover.",
  },
  {
    tag: "Village · Chicago Suburbs",
    title: "Off-grid street cameras replacing Flock",
    text: "Replacing the village's Flock cameras with Verkada bullet cameras on existing street poles — powered by solar and battery with a Verkada cellular gateway, since the poles have no power.",
  },
]

const services = [
  { title: "Verkada Video Security", text: "Dome, bullet, fisheye, PTZ and multisensor cameras with cloud management, smart search and no NVRs to maintain." },
  { title: "Verkada Access Control", text: "Door controllers, readers and mobile credentials — including migrations from Mercury, Access It!, Avigilon and other legacy systems." },
  { title: "Verkada Intercom", text: "Video intercoms for school vestibules, municipal lobbies and gates, tied into access control and cameras." },
  { title: "Air Quality & Environmental Sensors", text: "Vape, noise and environmental sensors for restrooms, locker rooms and server rooms." },
  { title: "Street & Remote Sites", text: "Solar/battery and cellular deployments for poles, parks, lots and other locations without power or network." },
  { title: "Design, Cabling & Support", text: "Site surveys, network readiness, structured cabling, installation, training and ongoing local service." },
]

const faqs = [
  {
    q: "Is Griffon Systems a Verkada partner?",
    a: "Yes. Griffon Systems is a Verkada partner based in Elmhurst, IL, designing and installing Verkada cameras, access control, intercom and sensors across Chicago and the suburbs.",
  },
  {
    q: "Can public agencies buy Verkada without going out to bid?",
    a: "Griffon is on the Verkada OMNIA Partners cooperative purchasing contract. Many schools, municipalities, park districts and police departments can buy through a cooperative contract instead of running their own RFP — check with your purchasing office on your agency's rules, and we'll provide the contract details.",
  },
  {
    q: "How is Verkada priced?",
    a: "Verkada pricing is hardware plus a per-device cloud license, typically on 1-, 3-, 5- or 10-year terms. There are no NVRs or on-site servers to buy. We provide a line-item quote covering hardware, licensing, cabling and installation.",
  },
  {
    q: "Can we keep some of our existing cameras?",
    a: "Often, yes. Verkada Command Connector can bring many existing ONVIF cameras into Verkada Command, so you can replace the oldest or most critical cameras first and upgrade the rest over time.",
  },
  {
    q: "Can you migrate our existing access control to Verkada?",
    a: "Yes. We plan phased migrations from Mercury-based and other legacy access control systems — building by building, with door schedules and credentials moved over so staff aren't locked out during cutover.",
  },
  {
    q: "What areas do you serve?",
    a: "Chicago and the surrounding suburbs — DuPage, Cook, Lake, Will, Kane and McHenry counties — from our office in Elmhurst.",
  },
]

const cities = [
  ["Chicago", "/locations/chicago"],
  ["Elmhurst", "/locations/elmhurst"],
  ["Oak Brook", "/locations/oak-brook"],
  ["Downers Grove", "/locations/downers-grove"],
  ["Naperville", "/locations/naperville"],
  ["Hinsdale", "/locations/hinsdale"],
  ["Wheaton", "/locations/wheaton"],
  ["Schaumburg", "/locations/schaumburg"],
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      serviceType: "Verkada installation and integration",
      name: "Verkada Installer in Chicago",
      url: pageUrl,
      description,
      areaServed: [
        { "@type": "City", name: "Chicago" },
        { "@type": "State", name: "Illinois" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "Griffon Systems, Inc.",
        url: "https://griffonsys.com/",
        telephone: "+16306070346",
        address: {
          "@type": "PostalAddress",
          streetAddress: "650 West Grand Ave #206",
          addressLocality: "Elmhurst",
          addressRegion: "IL",
          postalCode: "60126",
          addressCountry: "US",
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
}

const font = { fontFamily: "Optima" }

export default function VerkadaChicago() {
  return (
    <main className="container py-12">
      <Helmet>
        <title>{title}</title>
        {/* Canonical comes from global Canonical.jsx (non-www) */}
        <meta key="description" name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* HERO */}
      <section className="mb-16">
        <div className="relative overflow-hidden rounded-3xl shadow-lg h-[40vh] md:h-[55vh]">
          <img
            src="/img/real/verkada-hero.jpg"
            alt="Verkada camera installed by Griffon Systems in the Chicago area"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 text-white max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4" style={font}>
              Verkada Installer &amp; Integrator in Chicago
            </h1>
            <p className="text-lg md:text-xl opacity-90" style={font}>
              Verkada cameras, access control, intercom and sensors for Chicagoland schools,
              municipalities, police departments and businesses — designed, installed and supported
              by a local team in Elmhurst, IL.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact?subject=Verkada%20Quote"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-lg shadow w-fit"
              >
                Get a Verkada Quote
              </Link>
              <a
                href="tel:+16306070346"
                className="bg-white/15 hover:bg-white/25 border border-white/40 text-white px-6 py-3 rounded-xl text-lg w-fit"
              >
                Call 630-607-0346
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY GRIFFON */}
      <section className="mb-20 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6" style={font}>
          A Local Verkada Partner for Chicagoland
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          Griffon Systems has installed and supported enterprise security systems across Chicago and the
          suburbs for more than 15 years. We design Verkada deployments around how your buildings are
          actually used — school vestibules, police sally ports, public works yards, warehouses and
          offices — then install, configure and train your staff so the system is useful on day one.
        </p>
        <ul className="mt-6 space-y-2 text-gray-700 text-lg list-disc pl-6">
          <li>Local design, installation and service from Elmhurst — not a national call center</li>
          <li>Experience in K-12, municipal, police, park district and commercial environments</li>
          <li>Migrations from legacy cameras and access control, phased to avoid downtime</li>
          <li>Available to public agencies through the OMNIA Partners cooperative contract</li>
        </ul>
      </section>

      {/* OMNIA */}
      <section className="mb-20 bg-blue-50 border border-blue-100 rounded-3xl p-8 md:p-10 max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4" style={font}>
          Buy Verkada Through OMNIA Partners
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          Griffon Systems is on the Verkada OMNIA Partners cooperative purchasing contract. For many
          school districts, villages, park districts and police departments, that means you can purchase
          Verkada through an already-competed contract instead of writing and running your own bid —
          saving months on procurement. Ask us for the contract details to share with your purchasing office.
        </p>
        <Link
          to="/contact?subject=Verkada%20OMNIA%20Purchasing"
          className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow"
        >
          Ask About OMNIA Purchasing
        </Link>
      </section>

      {/* SERVICES */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8" style={font}>
          Verkada Systems We Install
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ title, text }) => (
            <div key={title} className="bg-gray-100 p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-700">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8" style={font}>
          Recent Chicagoland Verkada Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(({ tag, title, text }) => (
            <div key={title} className="border border-gray-200 p-6 rounded-2xl shadow-sm">
              <div className="text-sm uppercase tracking-wide text-blue-700 font-semibold mb-2">{tag}</div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-700">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-gray-700">
          See more of our work in{" "}
          <Link to="/from-the-field" className="text-blue-700 underline">From the Field</Link>.
        </p>
      </section>

      {/* WHO WE SERVE */}
      <section className="mb-20 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6" style={font}>
          Who We Install Verkada For
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          <Link to="/education" className="text-blue-700 underline">K-12 school districts</Link>,{" "}
          <Link to="/municipal" className="text-blue-700 underline">villages, cities and police departments</Link>,
          park districts, and{" "}
          <Link to="/commercial" className="text-blue-700 underline">commercial</Link> and{" "}
          <Link to="/manufacturing" className="text-blue-700 underline">manufacturing</Link> facilities across
          Cook, DuPage, Lake, Will, Kane and McHenry counties.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {cities.map(([name, to]) => (
            <Link key={to} to={to} className="px-3 py-1.5 rounded-full border border-gray-300 hover:bg-gray-100 text-sm">
              {name}
            </Link>
          ))}
          <Link to="/serviceareas" className="px-3 py-1.5 rounded-full border border-gray-300 hover:bg-gray-100 text-sm">
            All service areas →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6" style={font}>
          Verkada FAQ
        </h2>
        <div className="space-y-6 text-gray-700">
          {faqs.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-bold text-lg">{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-gray-700">
          Comparing platforms? Read our{" "}
          <Link to="/resources/verkada-vs-avigilon" className="text-blue-700 underline">Verkada vs Avigilon guide</Link>{" "}
          or see the full <Link to="/brands/verkada" className="text-blue-700 underline">Verkada product lineup</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center mb-24">
        <h2 className="text-2xl md:text-3xl font-bold mb-4" style={font}>
          Get a Verkada Quote for Your Site
        </h2>
        <p className="text-gray-700 text-lg mb-6">
          Free site walk and line-item quote for hardware, licensing and installation.
        </p>
        <Link
          to="/contact?subject=Verkada%20Quote"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg shadow-md"
        >
          Request a Quote
        </Link>
      </section>
    </main>
  )
}
