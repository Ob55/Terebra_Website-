import { Link } from 'react-router-dom'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import Timeline from '../components/Timeline.jsx'
import { centreFunctions, keeperFigures, keeperTimeline, knowledgeCommitments } from '../data/knowledge.js'
import { sitePhotos } from '../data/sitePhotos.js'

// SIGN-OFF REQUIRED: everything about Dr Githae on this page is draft copy from the Strategy & Developer
// Reference v2 and needs his written consent and the checks in docs/sign-off.md. Layout from Dennis's v3
// design; its "400+ species" figure and its list of partner institutions are left out until confirmed.

export default function KnowledgeKeepers() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">Knowledge Keepers</p>
        <h1>Guardians of indigenous wisdom</h1>
        <p className="section-intro" style={{ margin: '20px 0 0' }}>Long before African indigenous knowledge reached laboratories and universities, it was passed from generation to generation through observation, practice and the wisdom of elders.</p>
      </section>

      <section className="wrap">
        <Reveal className="pillar-row keeper-row" style={{ alignItems: 'start' }}>
          {/* Stands in for Dr Githae's approved portrait (docs/sign-off.md) */}
          <Photo photo={sitePhotos.kkForest} />
          <div>
            <h2>Dr Jack Githae</h2>
            <p style={{ marginTop: 16 }}>His journey began with his grandmother, who introduced him to the world of African medicinal plants. He trained as an agriculturalist, served in livestock development with FAO and UNDP, and has given more than five decades to indigenous plant medicine for people and animals.</p>
            <p style={{ marginTop: 16 }}>Through the School of Alternative Medicine and Technology (SAMTECH) in Nyeri he has helped advance the processing, use and teaching of African herbal knowledge. His 15-volume body of work is a remarkable intellectual heritage.</p>
            <div className="keeper-figures">
              {keeperFigures.map((f) => <div key={f.label} className="card text-center"><strong>{f.value}</strong><span>{f.label}</span></div>)}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal><h2 style={{ marginBottom: 32 }}>The journey so far</h2></Reveal>
        <Timeline items={keeperTimeline} />
      </section>

      <section className="wrap">
        <Reveal className="dark-band">
          <p className="section-label">Our partnership</p>
          <h2>This is where TereBra enters the story</h2>
          <p style={{ maxWidth: 720, marginTop: 16 }}>Together, we seek to carry this living knowledge forward from indigenous forests to nurseries, from farms to laboratories. We seek to preserve the wisdom without losing its roots, and create economic value without dispossessing its custodians.</p>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal>
          <h2>How we work with knowledge holders</h2>
          <p className="section-intro" style={{ margin: '12px 0 0' }}>Dr Githae is the source of the knowledge behind our work. He is an elder and originator and does not endorse products. Knowledge is shared with us on his terms, and its value is shared back.</p>
        </Reveal>
        <div className="grid g4" style={{ marginTop: 32 }}>
          {knowledgeCommitments.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}><div className="card"><h3 className="card-title">{c.title}</h3><p className="card-text">{c.body}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="wrap" id="centre" style={{ scrollMarginTop: 72 }}>
        <Reveal className="bot-intro">
          <div>
            <p className="section-label">Proposed</p>
            <h2>The Indigenous Knowledge Centre</h2>
            <p style={{ marginTop: 16 }}>Much of Africa’s knowledge about plants, food, animals and health is undocumented or at risk of disappearing. The Centre would bring knowledge keepers, scientists, farmers and students together to preserve it, explore it and share it responsibly.</p>
          </div>
          <Photo photo={sitePhotos.collections} />
        </Reveal>
        <div className="grid g3" style={{ marginTop: 40 }}>
          {centreFunctions.map((fn, i) => (
            <Reveal key={fn.name} delay={(i % 3) * 60}><div className="card"><h3 className="card-title">{fn.name}</h3><p className="card-text">{fn.body}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <h2>Traditional knowledge, in conversation with science</h2>
          <p style={{ maxWidth: 720, margin: '16px 0 28px' }}>Kenyan researchers, including at the Kenya Medical Research Institute (KEMRI), have long studied traditional and herbal medicine. We welcome that research. Mentioning it is context only. It does not mean any institution has tested, approved or endorsed TereBra or its products.</p>
          <div className="hero-row">
            <Link to="/botanicals" className="btn btn-green">Explore the Uzima Collection</Link>
            <Link to="/contact?type=research" className="btn btn-outline">Talk to us about research</Link>
          </div>
        </Reveal>
        <HealthDisclaimer className="mt-10" />
      </section>
    </div>
  )
}
