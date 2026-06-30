import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title: string
  description: string
  path?: string
  image?: string
}

const SITE_URL = 'https://www.volonaki-diaitologos.gr'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

export default function SEO({ title, description, path = '', image }: SEOProps) {
  const fullTitle = `${title} | Βολωνάκη Ευαγγελία – Διαιτολόγος Διατροφολόγος`
  const url = `${SITE_URL}${path}`
  const ogImage = image ?? DEFAULT_IMAGE

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="el_GR" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  )
}