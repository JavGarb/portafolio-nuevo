import ChapterSection from '../components/ChapterSection'
import './PortfolioSections.css'

type SectionProps = {
  isActive: boolean
}

export function WorkSection({ isActive }: SectionProps) {
  return (
    <ChapterSection id="work" number="01" label="Work" title="Selected work" isActive={isActive}>
      <div className="work-layout">
        <div className="work-layout__intro">
          <p className="section-lede">Real projects. Clear decisions. No invented case studies.</p>
          <p className="section-note">Project details will appear here when they are ready to share.</p>
        </div>

        <div className="work-status">
          <p className="work-status__label">PROJECT STATUS KEY</p>
          <ul>
            <li><span aria-hidden="true" className="status-mark status-mark--production" />Production</li>
            <li><span aria-hidden="true" className="status-mark status-mark--development" />In development</li>
            <li><span aria-hidden="true" className="status-mark status-mark--experiment" />Experiments</li>
          </ul>
        </div>

        <div aria-label="Case study structure" className="work-sequence" role="group">
          <span>Problem</span>
          <span>Response</span>
          <span>Architecture</span>
          <span>Result</span>
        </div>
      </div>
    </ChapterSection>
  )
}

export function ExpertiseSection({ isActive }: SectionProps) {
  return (
    <ChapterSection
      id="expertise"
      number="02"
      label="Expertise"
      title="How I think and build"
      isActive={isActive}
    >
      <div className="expertise-layout">
        <p className="section-lede">A map of capabilities, tools and working methods.</p>
        <p className="section-note">Specific details will be added from verified experience.</p>
        <div aria-hidden="true" className="expertise-index">
          <span>CAPABILITIES</span>
          <span>TECHNOLOGY</span>
          <span>APPROACH</span>
        </div>
      </div>
    </ChapterSection>
  )
}

export function LabSection({ isActive }: SectionProps) {
  return (
    <ChapterSection
      id="lab"
      number="03"
      label="Lab"
      title="Curiosity, in progress"
      isActive={isActive}
    >
      <div className="lab-layout">
        <p className="section-lede">A space for experiments, AI and technical exploration.</p>
        <div className="lab-specimen">
          <span className="lab-specimen__index">OPEN QUESTION / 00</span>
          <p>Experiments will be shown here when they are ready to share.</p>
          <span className="lab-specimen__aside">Side effect: one fewer bug.</span>
        </div>
      </div>
    </ChapterSection>
  )
}

export function AboutSection({ isActive }: SectionProps) {
  return (
    <ChapterSection
      id="about"
      number="04"
      label="About"
      title="The person behind the work"
      isActive={isActive}
    >
      <div className="about-layout">
        <p className="about-layout__statement">“I build things that matter.”</p>
        <p className="section-note">Personal story and working philosophy, in Javier’s own words, will go here.</p>
      </div>
    </ChapterSection>
  )
}

export function ContactSection({ isActive }: SectionProps) {
  return (
    <ChapterSection
      id="contact"
      number="05"
      label="Contact"
      title="Start a conversation"
      isActive={isActive}
    >
      <div className="contact-layout">
        <p className="section-lede">Have a real problem to solve?</p>
        <p className="section-note">Contact details will be added once confirmed.</p>
        <span aria-hidden="true" className="contact-layout__mark">↗</span>
      </div>
    </ChapterSection>
  )
}
