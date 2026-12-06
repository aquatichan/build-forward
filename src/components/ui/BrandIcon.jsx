import { siDiscord, siInstagram, siTiktok, siLinkedin, siGithub, siVercel, siNetlify, siFirebase, siRender, siYoutube, siGoogleforms, siGmail, siDevpost } from 'simple-icons'

// Brand logos (simple-icons). `color` overrides the brand's own hex.
const ICONS = { discord: siDiscord, instagram: siInstagram, tiktok: siTiktok, linkedin: siLinkedin, github: siGithub, vercel: siVercel, netlify: siNetlify, firebase: siFirebase, render: siRender, youtube: siYoutube, googleforms: siGoogleforms, gmail: siGmail, devpost: siDevpost }

export default function BrandIcon({ name, size = 20, color, className = '' }) {
  const i = ICONS[name]
  if (!i) return null
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill={color || `#${i.hex}`} aria-hidden="true">
      <path d={i.path} />
    </svg>
  )
}
