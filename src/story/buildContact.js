import * as c from '../lib/choreography'
import { track } from '../lib/track'

/** Adds the contact computer and its disk to the timeline. Returns their visible range. onLeave runs when they are out of sight. */
export function buildContact(tl, root, onLeave) {
  const contact = root.querySelector('[data-contact]')
  track(tl, contact, c.CONTACT_WIPE)
  track(tl, contact.querySelector('[data-contact-computer]'), c.CONTACT_RISE)
  track(tl, contact.querySelector('[data-contact-disk]'), c.DISK_EJECT)
  return [[contact, c.CONTACT_WIPE[0][0], c.TIMELINE_LENGTH, onLeave]]
}
