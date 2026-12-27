import { Link } from 'react-router-dom'

/**
 * TereBra wordmark — the supplied logo artwork (public/logo.webp).
 * `tone="light"` swaps in the variant whose "Agri Services" line is white,
 * for use on the forest-green footer and other dark bands.
 */
export default function Logo({ tone = 'dark', className = '', imgClassName = '' }) {
  const src = tone === 'light' ? '/logo-light.webp' : '/logo.webp'

  return (
    <Link
      to="/"
      className={`group inline-flex items-center ${className}`}
      aria-label="TereBra home"
    >
      <img
        src={src}
        alt="TereBra AgriServices"
        width={706}
        height={168}
        loading={tone === 'light' ? 'lazy' : undefined} // the light one sits in the footer
        className={`h-8 w-auto transition-transform duration-ui ease-soft group-hover:scale-[1.03] sm:h-9 ${imgClassName}`}
      />
    </Link>
  )
}
