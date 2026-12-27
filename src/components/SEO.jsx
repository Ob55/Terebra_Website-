import { Helmet } from 'react-helmet-async'
import { site } from '../data/site'

export default function SEO({ title, description, path = '' }) {
  const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`
  const url = `${site.url}${path}`
  const desc = description || 'Quantum wellness from nature to soul. Land restoration, herbal teas, farm shops, wellness retreats and education in Kenya.'

  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${site.url}/logo.png`} />
    </Helmet>
  )
}
