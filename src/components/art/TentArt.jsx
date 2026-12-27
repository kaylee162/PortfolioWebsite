export default function TentArt({ className }) {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="300" height="200" fill="#F9A9C9" />
      <circle cx="224" cy="62" r="34" fill="#FFC22E" />
      <path d="M0 170L80 70 140 140 200 90 300 170V200H0z" fill="#C73B7C" />
      <path d="M130 76L214 184H46z" fill="#EE4B2B" />
      <path d="M130 76L160 184H100z" fill="#231942" />
      <rect y="180" width="300" height="20" fill="#14724A" />
    </svg>
  )
}
