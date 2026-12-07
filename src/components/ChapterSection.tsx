import type { ReactNode } from 'react'

type ChapterSectionProps = {
  id: string
  number: string
  label: string
  title: string
  isActive: boolean
  children: ReactNode
}

function ChapterSection({ id, number, label, title, isActive, children }: ChapterSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={`chapter chapter--${id}`}
      data-active={isActive ? 'true' : 'false'}
      data-section
      id={id}
    >
      <div aria-hidden="true" className="chapter__rail">
        <span className="chapter__rail-line" />
        <span className="chapter__rail-node" />
      </div>

      <div className="chapter__body">
        <header className="chapter__heading">
          <p className="chapter__label">
            <span>{number}</span>
            <span aria-hidden="true">/</span>
            <span>{label}</span>
          </p>
          <h2 className="chapter__title" id={`${id}-title`}>
            {title}
          </h2>
        </header>
        <div className="chapter__content">{children}</div>
      </div>
    </section>
  )
}

export default ChapterSection
