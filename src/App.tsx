import { useEffect, useState } from 'react'
import SiteNavigation, { type SectionId } from './components/SiteNavigation'
import ThresholdMembrane from './components/ThresholdMembrane'
import {
  AboutSection,
  ContactSection,
  ExpertiseSection,
  LabSection,
  WorkSection,
} from './sections/ExperienceSections'
import './App.css'

const sectionIds: SectionId[] = ['work', 'expertise', 'lab', 'about', 'contact']

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('work')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

        if (currentSection && sectionIds.includes(currentSection.target.id as SectionId)) {
          setActiveSection(currentSection.target.id as SectionId)
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    )

    for (const id of sectionIds) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteNavigation activeSection={activeSection} />

      <main className="experience-main" id="main-content">
        <section aria-labelledby="hero-title" className="hero" id="home">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span aria-hidden="true" className="hero__eyebrow-mark" />
              BEYOND THE INTERFACE
            </p>
            <h1 className="hero__title" id="hero-title">
              I build things{' '}
              <br />
              <span>that matter.</span>
            </h1>
            <p className="hero__note">A portfolio in five chapters.</p>
            <a className="hero__link" href="#work">
              <span aria-hidden="true">01</span>
              <span>Explore the work</span>
              <span aria-hidden="true" className="hero__link-arrow">↓</span>
            </a>
          </div>

          <div className="hero__art">
            <ThresholdMembrane />
          </div>
        </section>

        <WorkSection isActive={activeSection === 'work'} />
        <ExpertiseSection isActive={activeSection === 'expertise'} />
        <LabSection isActive={activeSection === 'lab'} />
        <AboutSection isActive={activeSection === 'about'} />
        <ContactSection isActive={activeSection === 'contact'} />
      </main>

      <footer className="site-footer">
        <a href="#home">JAVIER<span aria-hidden="true">.</span></a>
        <p>BEYOND THE INTERFACE</p>
        <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  )
}

export default App
