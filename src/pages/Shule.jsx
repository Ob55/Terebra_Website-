import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ShuleChat from '../components/ShuleChat.jsx'
import { freeCourses, proposed } from '../data/courses.js'
import { v3Photos } from '../data/v3Photos.js'

export default function Shule() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <h1>TereBra Shule</h1>
        <p className="section-intro" style={{ margin: '20px 0 28px' }}>Shule is Swahili for school. It is where we will teach what we know about land, farming and African indigenous plants.</p>
        <Link to="/contact?type=courses" className="btn btn-green">Tell me when courses open</Link>
      </section>

      <section className="wrap">
        <Reveal>
          <p className="section-label">Start learning now</p>
          <h2>Free courses you can start today</h2>
          <p className="section-intro" style={{ margin: '12px 0 32px' }}>From other organisations. TereBra does not run them and is not connected to them.</p>
        </Reveal>
        <div className="shule-free-grid">
          {freeCourses.map((c, i) => (
            <Reveal key={c.url} delay={(i % 3) * 60}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="shule-free-card">
                <span className="shule-topic-tag">{c.topic}</span>
                <h3>{c.title}</h3>
                <p className="shule-provider">{c.provider}</p>
                <p className="shule-detail">{c.detail}</p>
                <span className="shule-link-arrow">Open the course &rarr;</span>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="shule-safety-note">
          <strong>Safety note:</strong> breathing exercises are not suitable for everyone. If you have a heart, lung or neurological condition, or are pregnant, speak to a doctor first.
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <p className="section-label">Coming from TereBra</p>
          <h2>Proposed courses</h2>
          <p className="section-intro" style={{ margin: '12px 0 0' }}>We are developing our curriculum. These are the subjects we plan to offer first.</p>
        </Reveal>
        <div className="shule-course-grid" style={{ marginTop: 32 }}>
          {proposed.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 60}>
              <div className="shule-course-card">
                <div className="shule-course-img">
                  <img {...v3Photos[s.photo]} loading="lazy" />
                  <div className="shule-course-badge">Coming soon</div>
                </div>
                <div className="shule-course-body"><div className="shule-course-tags"><span className="tag tag-green">{s.level}</span></div><h3>{s.title}</h3><p>{s.body}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="bot-intro" style={{ alignItems: 'start' }}>
          <div>
            <h2>Ask the Shule assistant</h2>
            <p style={{ marginTop: 16 }}>Put your question in English or Swahili. For anything about your own land, a visit from our team will tell you more.</p>
          </div>
          <ShuleChat />
        </div>
      </section>

      <section className="wrap">
        <Reveal className="dark-band text-center">
          <h2>More courses and explainer videos to follow</h2>
          <p style={{ maxWidth: 520, margin: '16px auto 24px' }}>TereBra Shule is growing. Register your interest and we will tell you when something new opens.</p>
          <Link to="/contact?type=courses" className="btn btn-green">Tell me when courses open</Link>
        </Reveal>
      </section>
    </div>
  )
}
