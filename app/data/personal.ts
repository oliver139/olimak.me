export interface Contact {
  labelKey: string
  href: string
  icon: string
}
export const contactList: Contact[] = [
  {
    labelKey: 'site.contact.github',
    icon: 'i-bxl-github',
    href: 'https://github.com/oliver139',
  },
  {
    labelKey: 'site.contact.bluesky',
    icon: 'i-bxl-bluesky',
    href: 'https://bsky.app/profile/oliver139.dev',
  },
  {
    labelKey: 'site.contact.x',
    icon: 'i-bxl-twitter-x',
    href: 'https://x.com/oliver139_dev',
  },
  {
    labelKey: 'site.contact.email',
    icon: 'i-ph-envelope-light',
    href: 'mailto:hi@olimak.me',
  },
]
