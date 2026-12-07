import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

const sections = [
  ['work', 'WORK'],
  ['expertise', 'EXPERTISE'],
  ['lab', 'LAB'],
  ['about', 'ABOUT'],
  ['contact', 'CONTACT'],
] as const

describe('portfolio interface', () => {
  it('introduces the portfolio with an accessible main heading', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 1, name: /I build things that matter/i })).toBeTruthy()
  })

  it('provides working in-page links to all five sections', () => {
    render(<App />)

    const navigation = screen.getByRole('navigation', { name: 'Primary sections' })

    for (const [id, label] of sections) {
      expect(document.getElementById(id)).toBeTruthy()
      expect(within(navigation).getByRole('link', { name: new RegExp(label, 'i') }).getAttribute('href')).toBe(`#${id}`)
    }

    expect(within(navigation).getByRole('link', { name: /work/i }).getAttribute('aria-current')).toBe('location')
  })

  it('opens the mobile menu and closes it after choosing a section', () => {
    render(<App />)

    const toggle = screen.getByRole('button', { name: 'Open section menu' })
    const mobileNavigation = document.getElementById('mobile-sections') as HTMLElement

    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(mobileNavigation.hasAttribute('hidden')).toBe(true)

    fireEvent.click(toggle)

    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(mobileNavigation.hasAttribute('hidden')).toBe(false)

    fireEvent.click(within(mobileNavigation).getByRole('link', { name: /work/i }))

    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(mobileNavigation.hasAttribute('hidden')).toBe(true)
  })

  it('responds to pointer movement on the decorative threshold membrane', () => {
    render(<App />)

    const membrane = screen.getByTestId('threshold-membrane')
    membrane.getBoundingClientRect = () =>
      ({
        left: 0,
        top: 0,
        width: 400,
        height: 300,
        right: 400,
        bottom: 300,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }) as DOMRect

    fireEvent.pointerMove(membrane, { clientX: 300, clientY: 75 })

    expect(membrane.style.getPropertyValue('--pointer-x')).toBe('0.5')
    expect(membrane.style.getPropertyValue('--pointer-y')).toBe('-0.5')

    fireEvent.pointerLeave(membrane)

    expect(membrane.style.getPropertyValue('--pointer-x')).toBe('0')
    expect(membrane.style.getPropertyValue('--pointer-y')).toBe('0')
  })
})
