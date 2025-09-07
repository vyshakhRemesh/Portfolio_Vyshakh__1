import React from 'react'
import { Helmet } from 'react-helmet-async'

export default function SEO(){
  const canonical = 'https://your-domain.com/'
  const jsonLd = {
    '@context':'https://schema.org',
    '@type':'Person',
    name:'Vyshakh R',
    jobTitle:'Frontend Developer',
    url: canonical,
    sameAs:[
      'https://linkedin.com/in/vyshakhremesh',
      'https://github.com/vyshakhRemesh'
    ]
  }
  return (
    <Helmet>
      <title>Vyshakh R — Frontend Developer</title>
      <meta name='description' content='Frontend Developer (React/Redux/TypeScript). Immediate joiner in the UAE.' />
      <link rel='canonical' href={canonical} />
      <script type='application/ld+json'>{JSON.stringify(jsonLd)}</script>
    </Helmet>
  )
}
