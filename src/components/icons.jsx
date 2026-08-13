const common = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function PulseMark(props) {
  return (
    <svg {...common} {...props}>
      <path d="M2 12h4l2 6 4-16 3 10h7" />
    </svg>
  )
}

export function NetworkMark(props) {
  return (
    <svg {...common} {...props}>
      <circle cx="12" cy="4.5" r="2.2" />
      <circle cx="5" cy="18.5" r="2.2" />
      <circle cx="19" cy="18.5" r="2.2" />
      <path d="M10.5 6.3 6.7 16.7M13.5 6.3l3.8 10.4M7.3 18.5h9.4" />
    </svg>
  )
}

export function ShieldMark(props) {
  return (
    <svg {...common} {...props}>
      <path d="M12 3l7 3v5.2c0 4.6-3 7.7-7 9.8-4-2.1-7-5.2-7-9.8V6l7-3z" />
      <path d="M9 12.2l2 2 4-4.4" />
    </svg>
  )
}

export function QuillMark(props) {
  return (
    <svg {...common} {...props}>
      <path d="M19 4c-6 0-13 3-14 12l3-1c2-8 7-10 11-11z" />
      <path d="M5 15c-1 2-1.5 3.5-2 5 1.5-.5 3-1 5-2" />
      <path d="M9.5 14.5 18 6" />
    </svg>
  )
}
