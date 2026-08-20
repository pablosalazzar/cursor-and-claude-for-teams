import type { HTMLAttributes } from 'react'
import { useId } from 'react'
import { Button } from '../Button'
import styles from './UserProfile.module.css'

export interface UserProfileProps extends HTMLAttributes<HTMLElement> {
  /** Display name shown as the profile heading. */
  name: string
  /** Contact email; rendered as a mailto link. */
  email: string
  /** Optional job title. */
  jobTitle?: string
  /** Optional photo. When omitted, initials are shown instead. */
  avatarUrl?: string
  /** Optional short bio. */
  bio?: string
  /** When provided, an Edit profile control is shown and this handler is called. */
  onEdit?: () => void
}

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

/**
 * Acme user profile card.
 *
 * Conventions this component follows (see .cursor/rules/frontend-standards.md):
 * - Named export + props interface, not a default export.
 * - Styling via CSS module, colors/spacing pulled from design tokens only.
 * - Accessible by default: semantic <article>, heading-labelled region,
 *   avatar alt text, native mailto link, keyboard-operable edit control.
 */
export function UserProfile({
  name,
  email,
  jobTitle,
  avatarUrl,
  bio,
  onEdit,
  className,
  ...rest
}: UserProfileProps) {
  const headingId = useId()

  return (
    <article
      className={[styles.profile, className].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
      {...rest}
    >
      {avatarUrl ? (
        <img className={styles.avatar} src={avatarUrl} alt="" />
      ) : (
        <div className={styles.initials} aria-hidden="true">
          {initialsFromName(name)}
        </div>
      )}

      <div className={styles.body}>
        <h2 id={headingId} className={styles.name}>
          {name}
        </h2>
        {jobTitle ? <p className={styles.jobTitle}>{jobTitle}</p> : null}
        <a className={styles.email} href={`mailto:${email}`}>
          {email}
        </a>
        {bio ? <p className={styles.bio}>{bio}</p> : null}
        {onEdit ? (
          <Button variant="secondary" onClick={onEdit} className={styles.edit}>
            Edit profile
          </Button>
        ) : null}
      </div>
    </article>
  )
}
