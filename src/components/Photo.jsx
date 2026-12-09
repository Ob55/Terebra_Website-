/**
 * Photograph with a caption that says what it shows. Photographer, source and
 * licence links live on /credits (linked from every page's footer), which is
 * how the site meets the CC BY / CC BY-SA attribution conditions. Don't remove
 * that page while these photos are in use.
 *
 * `photo` is an entry from src/data/pillarPhotos.js or src/data/sitePhotos.js:
 * { base, widths: [large, small], ratio: 'w/h', alt, caption, credit }.
 */
export default function Photo({ photo, sizes = '(min-width: 1024px) 50vw, 100vw', className = '', imgClassName = '', tone = 'light' }) {
  const [large, small] = photo.widths
  const [rw, rh] = photo.ratio.split('/').map(Number)
  const captionColor = tone === 'dark' ? 'text-white/60' : 'text-body'
  return (
    <figure className={className}>
      <img
        src={`${photo.base}-${large}.webp`}
        srcSet={`${photo.base}-${small}.webp ${small}w, ${photo.base}-${large}.webp ${large}w`}
        sizes={sizes}
        width={large}
        height={Math.round((large * rh) / rw)}
        loading="lazy"
        decoding="async"
        alt={photo.alt}
        style={{ aspectRatio: `${rw} / ${rh}` }}
        className={`w-full rounded-card bg-forest object-cover shadow-card ${imgClassName}`}
      />
      <figcaption className={`mt-3 text-xs leading-relaxed ${captionColor}`}>
        {photo.caption}
      </figcaption>
    </figure>
  )
}
