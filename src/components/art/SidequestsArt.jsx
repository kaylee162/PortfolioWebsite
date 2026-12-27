import home from '../../assets/sidequests/home.webp'
import map from '../../assets/sidequests/map.webp'
import passport from '../../assets/sidequests/passport.webp'

/** Three real screens from the app's design, home in front. */
export default function SidequestsArt({ className }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="h2-side" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#8447C9" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#C9A6F0" />
      <circle cx="300" cy="210" r="230" fill="url(#h2-side)" />
      <path
        d="M-20 350C80 390 120 250 40 200S90 60 210 90M400 340C470 390 590 340 540 250S470 120 640 70"
        fill="none"
        stroke="#fff"
        strokeWidth="11"
        strokeDasharray="4 24"
        strokeLinecap="round"
      />
      <image href={map} x="72" y="50" width="155" height="320" />
      <image href={passport} x="373" y="50" width="155" height="320" />
      <image href={home} x="205" y="14" width="190" height="392" />
    </svg>
  )
}
