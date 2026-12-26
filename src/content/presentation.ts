import type { Product } from './catalog'

type Scene = {
  /** Describes the illustration for people who cannot see it. */
  alt: string
  /** Home page headline for the app: the job it does, in one line. */
  job: string
}

export const scenes: Record<Product['mark'], Scene> = {
  code: { alt: 'Illustration: two JSON files side by side with one changed field, account status, highlighted.', job: 'Compare two API responses and see the one field that changed.' },
  notch: { alt: 'Illustration: a panel at the top of the screen holding files, a Pomodoro timer and a quick note.', job: 'Files, notes and timers, one glance away.' },
  assets: { alt: 'Illustration: a library of design files with tags, star ratings and smart folders.', job: 'Tag, rate and compare every design file you keep.' },
  media: { alt: 'Illustration: a batch of photos being resized to 1600 pixels and saved as WebP.', job: 'Resize a whole folder of photos in one go.' },
  search: { alt: 'Illustration: a search for a phrase, with matches found inside text files and in a file name.', job: 'Search inside the folders you choose.' },
  workspace: { alt: 'Illustration: a library of named workspace records for development, study and video work.', job: 'Keep a named setup for each kind of work.' },
  knowledge: { alt: 'Concept drawing: notes, bookmarks and references linked on a canvas. These tools are planned.', job: 'A planned canvas for notes and research.' },
}
