import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  children: ReactNode
}

/**
 * Standard Acme content card.
 * Uses a semantic <section> + heading pair so screen reader users get
 * a landmark and a labelled region, per our accessibility convention.
 */
export function Card({ title, children, className, ...rest }: CardProps) {
  return (
    <section
      className={[styles.card, className].filter(Boolean).join(' ')}
      aria-labelledby={`card-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
      {...rest}
    >
      <h3 id={`card-title-${title.replace(/\s+/g, '-').toLowerCase()}`} className={styles.title}>
        {title}
      </h3>
      <div className={styles.body}>{children}</div>
    </section>
  )
}
