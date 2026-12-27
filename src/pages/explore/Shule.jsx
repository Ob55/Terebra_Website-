import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { courses } from '../../data/courses'
import './Shule.css'

const freeCourses = [
  {
    key: 'herbal-foundations',
    topic: 'Herbs',
    title: 'Herbal Foundations',
    provider: 'Herbalista Free School',
    detail: 'Free with account. Roughly 40 to 50 hours of content.',
    url: 'https://www.herbalista.org/free-herbal-school',
  },
  {
    key: 'breatheology',
    topic: 'Breathwork',
    title: 'Breatheology Discovery',
    provider: 'Breatheology',
    detail: 'Three beginner videos over three days, about an hour in total.',
    url: 'https://www.breatheology.com/discovery/',
  },
  {
    key: 'stress-who',
    topic: 'Calm',
    title: 'Doing What Matters in Times of Stress',
    provider: 'WHO',
    detail: 'Self-help guide with audio, used for a few minutes a day.',
    url: 'https://www.who.int/publications/i/item/9789240003927',
  },
  {
    key: 'nutrition-ou',
    topic: 'Food',
    title: 'The science of nutrition and healthy eating',
    provider: 'The Open University',
    detail: '24 hours at introductory level, with a free badge.',
    url: 'https://www.open.edu/openlearn/science-maths-technology/the-science-nutrition-and-healthy-eating/content-section-overview',
  },
  {
    key: 'seed-supply-fao',
    topic: 'Land',
    title: 'Planning seed and seedling supply',
    provider: 'FAO',
    detail: 'About two hours, with a badge for passing the exam.',
    url: 'https://elearning.fao.org/course/view.php?id=898',
  },
  {
    key: 'agroforestry-fao',
    topic: 'Farming',
    title: 'Introduction to agroforestry',
    provider: 'FAO',
    detail: '90 minutes, with a badge for passing the exam.',
    url: 'https://elearning.fao.org/course/view.php?id=879',
  },
]

export default function Shule() {
  return (
    <>
      <SEO title="TereBra Shule" path="/explore/shule" description="Courses on regenerative agriculture, herbal science, nutrition and sustainable living. Coming soon." />

      <section className="wrap">
        <ScrollReveal>
          <h1>TereBra Shule</h1>
          <p className="section-intro">Learn the science of regeneration. From soil health to herbal blending, our courses translate decades of field knowledge into practical skills you can use.</p>
        </ScrollReveal>
      </section>

      {/* Free courses you can start today */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Start learning now</p>
          <h2>Free courses you can start today</h2>
          <p style={{ color: 'var(--grey)', marginTop: '8px', marginBottom: '32px' }}>These are free courses from leading organisations around the world. They complement what TereBra Shule will offer.</p>
        </ScrollReveal>

        <div className="shule-free-grid">
          {freeCourses.map((c, i) => (
            <ScrollReveal key={c.key} delay={i * 60}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="shule-free-card">
                <span className="shule-topic-tag">{c.topic}</span>
                <h3>{c.title}</h3>
                <p className="shule-provider">{c.provider}</p>
                <p className="shule-detail">{c.detail}</p>
                <span className="shule-link-arrow">Start course &rarr;</span>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <div className="shule-safety-note">
          <strong>Safety note:</strong> Breathing exercises can affect blood pressure and consciousness. If you have a respiratory, cardiovascular or neurological condition, consult a medical professional before starting a breathwork programme.
        </div>
      </section>

      {/* Upcoming TereBra courses */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Coming from TereBra</p>
          <h2>Proposed courses</h2>
          <p style={{ color: 'var(--grey)', marginTop: '8px', marginBottom: '32px' }}>We are developing our curriculum. These are the subjects we plan to offer first.</p>

          <div className="shule-course-grid">
            {courses.map((course, i) => (
              <ScrollReveal key={course.key} delay={i * 60}>
                <div className="shule-course-card">
                  {course.img && (
                    <div className="shule-course-img">
                      <img src={course.img} alt={course.title} loading="lazy" />
                      <div className="shule-course-badge">Coming soon</div>
                    </div>
                  )}
                  <div className="shule-course-body">
                    <div className="shule-course-tags">
                      <span className="tag tag-green">{course.level}</span>
                      <span className="tag" style={{ background: 'var(--grey-light)', color: 'var(--charcoal)' }}>{course.duration}</span>
                    </div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <h2>More courses and explainer videos to follow</h2>
            <p style={{ maxWidth: '520px', margin: '16px auto 24px' }}>TereBra Shule is growing. We are building original courses and curating the best free resources from around the world. Register your interest and we will notify you when new content drops.</p>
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
