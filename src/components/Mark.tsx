import type { ReactNode } from 'react'
import type { Product } from '../content/catalog'

type MarkName = Product['mark']

/** One glyph per app. The icon, the wallpaper and the app page all draw the same shapes. */
const glyphs: Record<MarkName, ReactNode> = {
  code: <g fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 11h-1.5c-3 0-4.5 1.5-4.5 4.5V20c0 2.5-1.3 4-4 4 2.7 0 4 1.5 4 4v4.5c0 3 1.5 4.5 4.5 4.5H19"/><path d="M29 11h1.5c3 0 4.5 1.5 4.5 4.5V20c0 2.5 1.3 4 4 4-2.7 0-4 1.5-4 4v4.5c0 3-1.5 4.5-4.5 4.5H29"/></g>,
  notch: <g fill="currentColor"><rect x="8" y="10" width="32" height="13" rx="6.5"/><rect x="13" y="27.5" width="22" height="5" rx="2.5" opacity=".6"/><rect x="18" y="36" width="12" height="3.5" rx="1.75" opacity=".35"/></g>,
  assets: <g fill="currentColor"><rect x="9" y="9" width="13.5" height="18" rx="3"/><circle cx="32.3" cy="15.8" r="6.7"/><rect x="9" y="30.5" width="13.5" height="8.5" rx="3" opacity=".55"/><rect x="25.5" y="26" width="13.5" height="13" rx="3" opacity=".8"/></g>,
  media: <g fill="currentColor"><path d="M10 13.2c0-1.7 1.8-2.7 3.2-1.8l14 9.7c1.5 1 1.5 4.8 0 5.8l-14 9.7c-1.4 1-3.2-.1-3.2-1.8z" opacity=".5"/><path d="M22 13.2c0-1.7 1.8-2.7 3.2-1.8l13.3 9.9c1.7 1.3 1.7 4.1 0 5.4l-13.3 9.9c-1.4 1-3.2-.1-3.2-1.8z"/></g>,
  search: <g fill="none" stroke="currentColor" strokeLinecap="round"><circle cx="21.5" cy="21.5" r="11" strokeWidth="4.2"/><path d="m30 30 8 8" strokeWidth="5"/><path d="M17 19.5h9M17 24h5.5" strokeWidth="2.6" opacity=".7"/></g>,
  workspace: <g fill="currentColor"><rect x="8" y="10" width="19" height="28" rx="3.5"/><rect x="30" y="10" width="10" height="12.5" rx="3" opacity=".75"/><rect x="30" y="25.5" width="10" height="12.5" rx="3" opacity=".45"/></g>,
  knowledge: <g stroke="currentColor" strokeWidth="2.6" fill="none"><path d="m15 18 16-5M14 22l6 12M34 16l-9 18" opacity=".6"/><circle cx="12" cy="19" r="4.5" fill="currentColor"/><circle cx="35" cy="12.5" r="4" fill="currentColor"/><circle cx="22.5" cy="36" r="4.5" fill="currentColor"/></g>,
}

export function Mark({ name }: { name: MarkName }) {
  return <span className={'app-icon hue-' + name}><svg viewBox="0 0 48 48" aria-hidden="true">{glyphs[name]}</svg></span>
}

/** Oversized, tonal version of the glyph used as each app's desktop wallpaper. */
const wallpapers: Record<MarkName, ReactNode> = {
  code: <g fill="none" stroke="currentColor" strokeWidth="96" strokeLinejoin="round" strokeLinecap="round"><path d="M330 40h-40c-80 0-120 40-120 120v90c0 60-40 100-110 100 70 0 110 40 110 100v90c0 80 40 120 120 120h40"/><path d="M870 40h40c80 0 120 40 120 120v90c0 60 40 100 110 100-70 0-110 40-110 100v90c0 80-40 120-120 120h-40"/></g>,
  notch: <g fill="none" stroke="currentColor" strokeWidth="54"><rect x="330" y="-190" width="540" height="330" rx="120"/><rect x="215" y="-190" width="770" height="450" rx="180"/><rect x="100" y="-190" width="1000" height="570" rx="240"/><rect x="-15" y="-190" width="1230" height="690" rx="300"/><rect x="-130" y="-190" width="1460" height="810" rx="360"/></g>,
  assets: <g fill="currentColor"><rect x="-40" y="-40" width="300" height="420" rx="48"/><circle cx="452" cy="150" r="150"/><rect x="-40" y="420" width="300" height="340" rx="48"/><rect x="302" y="342" width="300" height="420" rx="48"/><rect x="644" y="-40" width="300" height="300" rx="48"/><circle cx="794" cy="450" r="150"/><rect x="986" y="-40" width="300" height="480" rx="48"/><rect x="986" y="482" width="300" height="300" rx="48"/></g>,
  media: <g fill="currentColor"><path d="M-60 40 420 350-60 660z"/><path d="M330 40 810 350 330 660z"/><path d="M720 40l480 310-480 310z"/></g>,
  search: <g fill="none" stroke="currentColor" strokeWidth="60"><circle cx="430" cy="330" r="110"/><circle cx="430" cy="330" r="240"/><circle cx="430" cy="330" r="370"/><circle cx="430" cy="330" r="500"/><circle cx="430" cy="330" r="630"/><circle cx="430" cy="330" r="760"/></g>,
  workspace: <g fill="currentColor"><rect x="-40" y="-40" width="520" height="780" rx="40"/><rect x="520" y="-40" width="330" height="380" rx="40"/><rect x="520" y="380" width="330" height="380" rx="40"/><rect x="890" y="-40" width="370" height="240" rx="40"/><rect x="890" y="240" width="370" height="520" rx="40"/></g>,
  knowledge: <g fill="none" stroke="currentColor" strokeWidth="30"><path d="m120 180 420-90 480 180M120 180l220 400 680-310M540 90 340 580l520 60 160-370"/><g fill="currentColor"><circle cx="120" cy="180" r="56"/><circle cx="540" cy="90" r="40"/><circle cx="1020" cy="270" r="72"/><circle cx="340" cy="580" r="64"/><circle cx="860" cy="640" r="44"/></g></g>,
}

export function Wallpaper({ name }: { name: MarkName }) {
  return <svg className="wallpaper" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{wallpapers[name]}</svg>
}

export function BrandMark() {
  return <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="currentColor"/><path d="M23 10 10.8 37h6.1l2.4-5.6h9.9l2.4 5.6h6.2L25.2 10H23Zm1.2 9.5 2.9 7.1h-5.7l2.8-7.1Z" fill="#fff"/><circle cx="36.3" cy="12.7" r="3.5" fill="#ff5a2b"/></svg>
}
