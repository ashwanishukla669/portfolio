import type { Metadata } from 'next'
import Hero from './components/AboutMe/Hero'
import { LookingFor } from './components/LookingFor/LookingFor'
import { About } from './components/About/About'
import { Skills } from './components/Skills/Skills'
import { Experience } from './components/Experience/Experience'
import {
  EMAIL,
  JOB_TITLE,
  SITE_URL,
} from './data/profile'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

// Tells Google who this page is about.
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ashwani Shukla',
  jobTitle: JOB_TITLE,
  url: SITE_URL,
  image: `${SITE_URL}/profile-photo.webp`,
  email: `mailto:${EMAIL}`,
  worksFor: { '@type': 'Organization', name: 'OMLogic Consulting Pvt Ltd' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Delhi' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rohini, Delhi',
    addressCountry: 'IN',
  },
  knowsAbout: ['WordPress', 'Shopify', 'WooCommerce', 'Elementor', 'React.js', 'Next.js'],
  sameAs: [
    'https://www.ashwanishukla.in/',
    'https://www.linkedin.com/in/shuklaashwani/',
    'https://www.youtube.com/@TechAshwaniShukla/',
  ],
}

const Page = () => {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <LookingFor />
      <About />
      <Skills />
      <Experience />
    </>
  )
}

export default Page
