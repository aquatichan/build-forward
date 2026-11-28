import { useId } from 'react'

// React Bits "Text Loop", cross mode: two curved ribbons crossing in an X, scrolling in opposite directions.
// Transparent everywhere except the ribbons themselves.
function Strip({ id, d, text, speed, reverse, fill, color }) {
  const unit = `${text}    `.repeat(12)
  return (
    <g>
      <path d={d} fill="none" stroke={fill} strokeWidth="96" strokeLinecap="butt" />
      <path id={id} d={d} fill="none" />
      <text className="textloop__t" fill={color} dominantBaseline="central">
        <textPath href={`#${id}`}>
          {unit}
          <animate attributeName="startOffset" from={reverse ? '-1200' : '0'} to={reverse ? '0' : '-1200'} dur={`${speed}s`} repeatCount="indefinite" />
        </textPath>
      </text>
    </g>
  )
}

export default function TextLoop({ text = 'build ✦ forward', curviness = 20, speed = 26, className = '' }) {
  const id = useId().replace(/:/g, '')
  const c = curviness * 2.6
  return (
    <svg className={`textloop ${className}`} viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice" aria-label="Build Forward" role="img">
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="1"><stop offset="0" stopColor="#0b8fd6" /><stop offset=".5" stopColor="#2563ff" /><stop offset="1" stopColor="#7a1cff" /></linearGradient>
      </defs>
      <Strip id={`${id}b`} d={`M-200,${60} Q720,${160 + c * Math.PI} 1640,${60}`} text={text} speed={speed} reverse fill="#0a1330" color="#ffffff" />
      <Strip id={`${id}a`} d={`M-200,${260} Q720,${160 - c * Math.PI} 1640,${260}`} text={text} speed={speed} fill={`url(#${id}g)`} color="#ffffff" />
    </svg>
  )
}
