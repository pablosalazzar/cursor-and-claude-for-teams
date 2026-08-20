/**
 * Acme design tokens.
 *
 * Single source of truth for color, spacing and radius so components
 * never hard-code raw values. Exported as CSS custom properties in
 * `tokens.css` and mirrored here for use in TS/TSX when a component
 * needs a token value in logic (not just styling).
 */
export const colors = {
  ink: '#1C2230',
  slate: '#4A5468',
  mist: '#EDEFF3',
  paper: '#FAFAF8',
  copper: '#B5652D',
  copperDark: '#8F4E20',
  success: '#2E7D5B',
  danger: '#B23A3A',
} as const

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '40px',
} as const

export const radius = {
  sm: '4px',
  md: '8px',
  pill: '999px',
} as const

export type ColorToken = keyof typeof colors
