/**
 * Reusable Sakhi brand mark preserving the stylised diya/lotus identity.
 * - variant="dark": terracotta emblem + terracotta wordmark (for light backgrounds)
 * - variant="light": warm ivory/peach lotus + light wordmark (for dark backgrounds)
 * - markOnly: renders only the emblem (e.g., chat intro badge)
 */
export default function SakhiLogo({
  variant = 'dark',
  size = 'md',
  markOnly = false,
  className = '',
}) {
  const isLight = variant === 'light'
  const badgeFill = isLight ? 'rgba(255, 245, 235, 0.14)' : '#9B3019'
  const outerFill = isLight ? '#FFFAF2' : '#FFF0DC'
  const innerFill = '#FFC7A0'

  const icon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width="36"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="15" fill={badgeFill} />
      <path d="M32 50 Q8 48 9 24 Q31 24 32 50" fill={outerFill} />
      <path d="M32 50 Q56 48 55 24 Q33 24 32 50" fill={outerFill} />
      <path d="M32 39 Q17 24 32 9 Q47 24 32 39" fill={innerFill} />
    </svg>
  )

  if (markOnly) {
    return (
      <span className={`sakhi-logo sakhi-logo--${variant} sakhi-logo--${size} ${className}`}>
        {icon}
      </span>
    )
  }

  return (
    <span className={`sakhi-logo sakhi-logo--${variant} sakhi-logo--${size} ${className}`}>
      {icon}
      <span>Sakhi</span>
    </span>
  )
}
