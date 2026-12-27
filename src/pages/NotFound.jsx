import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" />
      <section className="wrap text-center" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
        <h1 style={{ fontSize: '6rem', color: 'var(--green)', opacity: 0.3, lineHeight: 1 }}>404</h1>
        <h2 style={{ marginTop: '16px' }}>Page not found</h2>
        <p style={{ color: 'var(--grey)', marginTop: '12px' }}>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn btn-green" style={{ marginTop: '24px' }}>Back to home</Link>
      </section>
    </>
  )
}
