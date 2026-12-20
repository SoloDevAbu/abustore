export function Arrow({ direction = 'out' }: { direction?: 'out' | 'down' }) {
  return <svg className="link-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={direction === 'down' ? 'M8 3v10m-4-4 4 4 4-4' : 'M4 12l8-8m-6 0h6v6'}/>
  </svg>
}
