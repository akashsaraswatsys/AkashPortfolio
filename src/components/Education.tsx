import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './styles/Experience.css'

gsap.registerPlugin(ScrollTrigger)

const education = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    school: 'RKGIT Ghaziabad',
    location: 'Ghaziabad, Uttar Pradesh',
    period: 'Aug 2019 – Jul 2023',
    score: 'CGPA: 7.78',
  },
  {
    degree: 'Intermediate (XII)',
    school: 'SRS International School',
    location: 'Mathura, India',
    period: '2019',
    score: 'Intermediate',
  },
]

const Education = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: '.education-grid', start: 'top 85%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="experience-section">
      <h2 className="experience-heading education-heading" style={{ marginTop: 0 }}>
        <span className="heading-accent">Education</span>
      </h2>

      <div className="education-grid">
        {education.map((edu, i) => (
          <div key={i} className="edu-card hover-target">
            <div className="edu-card-accent" />
            <div className="edu-header">
              <h3 className="edu-degree">{edu.degree}</h3>
              <span className="edu-score">{edu.score}</span>
            </div>
            <p className="edu-school">{edu.school}</p>
            <p className="edu-meta">
              {edu.location} <span className="edu-period">• {edu.period}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education
