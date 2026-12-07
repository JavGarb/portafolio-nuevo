import { useRef, useState, type KeyboardEvent } from 'react'
import './SiteNavigation.css'

export type SectionId = 'work' | 'expertise' | 'lab' | 'about' | 'contact'

type SiteNavigationProps = {
  activeSection: SectionId
}

const sections: { id: SectionId; label: string; number: string }[] = [
  { id: 'work', label: 'Work', number: '01' },
  { id: 'expertise', label: 'Expertise', number: '02' },
  { id: 'lab', label: 'Lab', number: '03' },
  { id: 'about', label: 'About', number: '04' },
  { id: 'contact', label: 'Contact', number: '05' },
]

function SectionLinks({
  activeSection,
  onNavigate,
}: {
  activeSection: SectionId
  onNavigate?: () => void
}) {
  return (
    <ul className="section-links">
      {sections.map(({ id, label, number }) => (
        <li key={id}>
          <a
            aria-current={activeSection === id ? 'location' : undefined}
            className="section-links__link"
            href={`#${id}`}
            onClick={onNavigate}
          >
            <span aria-hidden="true" className="section-links__number">
              {number}
            </span>
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function SiteNavigation({ activeSection }: SiteNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <a aria-label="Javier, back to top" className="site-header__wordmark" href="#home">
        JAVIER<span aria-hidden="true">.</span>
      </a>

      <nav aria-label="Primary sections" className="site-header__desktop-nav">
        <SectionLinks activeSection={activeSection} />
      </nav>

      <button
        aria-controls="mobile-sections"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Close section menu' : 'Open section menu'}
        className="site-header__menu-toggle"
        onClick={() => setIsMenuOpen((open) => !open)}
        ref={menuButtonRef}
        type="button"
      >
        <span>{isMenuOpen ? 'CLOSE' : 'MENU'}</span>
        <span aria-hidden="true">05</span>
      </button>

      <nav
        aria-label="Mobile sections"
        className="site-header__mobile-nav"
        hidden={!isMenuOpen}
        id="mobile-sections"
      >
        <SectionLinks activeSection={activeSection} onNavigate={() => setIsMenuOpen(false)} />
      </nav>
    </header>
  )
}

export default SiteNavigation
