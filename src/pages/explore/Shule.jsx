import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { courses } from '../../data/courses'

export default function Shule() {
  return (
    <>
      <SEO title="TereBra Shule" path="/explore/shule" description="Courses on regenerative agriculture, herbal science, nutrition and sustainable living. Coming soon." />

      <section className="wrap">
        <ScrollReveal>
          <span className="tag" style={{ background: '#2B2B2B20', color: 'var(--charcoal)' }}>Door 5</span>
          <h1 style={{ marginTop: '12px' }}>TereBra Shule</h1>
          <p className="section-intro">Learn the science of regeneration. From soil health to herbal blending, our courses translate decades of field knowledge into practical skills you can use.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>Proposed courses</h2>
          <p style={{ color: 'var(--grey)', marginTop: '8px', marginBottom: '32px' }}>We are developing our curriculum. These are the subjects we plan to offer first.</p>

          <div className="grid g2">
            {courses.map((course, i) => (
              <ScrollReveal key={course.key} delay={i * 60}>
                <div className="card">
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                    <span className="tag tag-green">{course.level}</span>
                    <span className="tag" style={{ background: 'var(--grey-light)', color: 'var(--charcoal)' }}>{course.duration}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p style={{ color: 'var(--grey)', fontSize: '0.9rem', marginTop: '8px' }}>{course.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <h2>Courses are coming</h2>
            <p style={{ maxWidth: '480px', margin: '16px auto 24px' }}>We are still setting up TereBra Shule. Leave your details and we will notify you when enrolment opens.</p>
            <a
              href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'm%20interested%20in%20TereBra%20Shule%20courses`}
              className="btn btn-green"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tell me when courses open
            </a>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
