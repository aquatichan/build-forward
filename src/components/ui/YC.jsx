// Y Combinator mark, for partners that are YC companies (`yc: true` in the content files).
// Always says "Backed by": YC backs the partner, it does not sponsor Build Forward.
export function YCMark({ size = 20 }) {
  return (
    <svg className="yc__mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#f26522" />
      <path d="M18 14h6.2L32 29.6 39.8 14H46L34.7 35.6V50h-5.4V35.6Z" fill="#fff" />
    </svg>
  )
}

export default function YCBadge() {
  return <span className="yc"><YCMark /> Backed by Y Combinator</span>
}
