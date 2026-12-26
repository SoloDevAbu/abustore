import type { ReactNode } from 'react'

const paths = {
  arrow: <path d="M3 8h10M9 4l4 4-4 4"/>,
  out: <path d="M5 11l6-6m-5 0h5v5"/>,
  down: <path d="M8 3v10M4 9l4 4 4-4"/>,
  download: <path d="M8 2.5v7.5M4.8 7 8 10.2 11.2 7M3 13.2h10"/>,
  check: <path d="m3.5 8.4 3 3 6-6.6"/>,
  minus: <path d="M4 8h8"/>,
  plus: <path d="M8 4v8M4 8h8"/>,
  search: <><circle cx="7" cy="7" r="4"/><path d="m10 10 3.2 3.2"/></>,
  file: <path d="M4 2.5h5l3 3v8H4zM9 2.5v3h3"/>,
  folder: <path d="M2.5 4.2h4l1.3 1.6h5.7v6.7h-11z"/>,
  star: <path d="m8 2.8 1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 11l-3.2 1.7.6-3.6L2.8 6.6l3.6-.5z"/>,
  clock: <><circle cx="8" cy="8" r="5.3"/><path d="M8 5v3.2l2 1.3"/></>,
  pin: <path d="M6 2.8h4l-.6 4 1.8 1.8H4.8L6.6 6.8zM8 8.6v4.6"/>,
  note: <path d="M3.2 3.2h9.6v6.4l-3.2 3.2H3.2zM5.6 6h4.8M5.6 8.4h3"/>,
  clipboard: <path d="M5.8 3.4H4v10h8v-10h-1.8M5.8 2.4h4.4v2.2H5.8z"/>,
  bolt: <path d="M8.8 2 4 9h3.6L7 14l5-7H8.3z"/>,
  image: <><path d="M2.5 3.5h11v9h-11z"/><path d="m3 11.5 3-3 2 2 2.2-2.6 3 3.2"/></>,
  film: <path d="M2.5 3.5h11v9h-11zM5 3.5v9M11 3.5v9M2.5 8h11"/>,
  wave: <path d="M3 6.5v3M5.5 4.5v7M8 3v10M10.5 5v6M13 6.5v3"/>,
  page: <path d="M4 2.5h8v11H4zM6 5.5h4M6 8h4M6 10.5h2"/>,
  wifiOff: <path d="M2 6.3a9 9 0 0 1 3-1.8M14 6.3a9 9 0 0 0-5.6-2.2M4.3 8.7a5.6 5.6 0 0 1 2-1.2M11.7 8.7a5.6 5.6 0 0 0-1.3-.9M6.7 11a2 2 0 0 1 2.6 0M2.5 2.5l11 11"/>,
  laptop: <path d="M3.5 3.5h9v6.5h-9zM1.8 12.5h12.4"/>,
  server: <path d="M3 3h10v4H3zM3 9h10v4H3zM5.3 5h.1M5.3 11h.1"/>,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
