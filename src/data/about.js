import camping from '../assets/camping.webp'
import snowboarding from '../assets/snowboarding.webp'

export const about = {
  heading: 'About Me',
  specs: [
    { label: 'Education', value: 'Computational Media at Georgia Tech' },
    { label: 'Currently', value: 'Digital technology co-op at Chick-fil-A' },
    { label: 'Previously', value: 'Software engineering intern at Bank of America' },
    { label: 'Fun fact', value: 'Earned my Eagle Scout rank' },
    { label: 'Also making', value: 'Graphic design, video, photography, and pottery' },
  ],
  photo: { title: 'kaylee.png' },
  onCampus: {
    title: 'on campus',
    roles: [
      { club: 'iOS Club', role: 'Senior Designer' },
      { club: 'Photography GT', role: 'Director of Media' },
    ],
  },
  offTheClock: {
    title: 'off the clock',
    photos: [
      { caption: 'Camping', src: camping, alt: 'Kaylee wearing a hiking backpack and pointing toward a mountain ridge' },
      { caption: 'Snowboarding', src: snowboarding, alt: 'Three snowboarders with their boards, looking out at snowy slopes' },
    ],
    link: { label: '@kaylee_takes_pics', href: 'https://www.instagram.com/kaylee_takes_pics/' },
  },
}
