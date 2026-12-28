// The real screenshots and recordings in each project window. The first one is what the window opens with.
import buzzedinBoard from '../assets/projects/buzzedin-board.webp'
import buzzedinJobs from '../assets/projects/buzzedin-jobs.webp'
import buzzedinTracker from '../assets/projects/buzzedin-tracker.webp'
import garminActivities from '../assets/projects/garmin-activities.webp'
import garminDashboard from '../assets/projects/garmin-dashboard.webp'
import garminTraining from '../assets/projects/garmin-training.webp'
import photographyDemo from '../assets/projects/gt-photography-demo.mp4'
import photographyGallery from '../assets/projects/gt-photography-gallery.webp'
import photographyHome from '../assets/projects/gt-photography-home.webp'
import trailDemo from '../assets/projects/trail-tales-demo.mp4'
import trailHome from '../assets/projects/trail-tales-home.webp'
import trailMap from '../assets/projects/trail-tales-map.webp'
import trailStats from '../assets/projects/trail-tales-stats.webp'

/** caption names its button. alt describes it. A video's poster shows while it loads. */
export const galleries = {
  'garmin-analyzer': [
    { caption: 'Dashboard', src: garminDashboard, alt: 'Dashboard with miles this week, the next planned run, recovery, and activity charts' },
    { caption: 'Activities', src: garminActivities, alt: 'Activities page with total miles, time by sport, and a chart of the last 12 weeks' },
    { caption: 'Training plan', src: garminTraining, alt: 'Half marathon plan with the weeks left drawn as a climb up a mountain and a daily schedule' },
  ],
  buzzedin: [
    { caption: 'Job search', src: buzzedinJobs, alt: 'Job search with filters for location, salary, and skills above a map of openings across the United States' },
    { caption: 'Kanban board', src: buzzedinBoard, alt: 'Kanban board of applicants in five columns: applied, in review, interview, offered, and closed' },
    { caption: 'Tracker', src: buzzedinTracker, alt: 'Application tracker listing five applications with their company, status, and date' },
  ],
  'gt-photography': [
    { caption: 'Video demo', video: photographyDemo, poster: photographyHome, alt: 'Recording of the home page and the photo gallery being filtered by category' },
    { caption: 'Gallery', src: photographyGallery, alt: 'Gallery page with student photos grouped by category' },
  ],
  'trail-tales': [
    { caption: 'Video demo', video: trailDemo, poster: trailHome, alt: 'Recording of a journal entry, the map of pinned trips, and the stats pages' },
    { caption: 'Map', src: trailMap, alt: 'Map of the southeastern United States with a pin for each trip' },
    { caption: 'Stats', src: trailStats, alt: 'Stats page with counts of adventures, miles, states, parks, and photos' },
  ],
}
