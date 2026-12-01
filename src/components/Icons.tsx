/** One drawn icon set: 24px grid, 1.5 stroke, round joins. */
type P = { className?: string; title?: string };
const base = (className?: string) => ({
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5,
  strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className, "aria-hidden": true,
});

export const Search = ({ className }: P) => (<svg {...base(className)}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>);
export const Menu = ({ className }: P) => (<svg {...base(className)}><path d="M3.5 8h17M3.5 16h17" /></svg>);
export const Close = ({ className }: P) => (<svg {...base(className)}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Chevron = ({ className }: P) => (<svg {...base(className)}><path d="m6 9 6 6 6-6" /></svg>);
export const Arrow = ({ className }: P) => (<svg {...base(className)}><path d="M4 12h16M14 6l6 6-6 6" /></svg>);
export const ArrowUpRight = ({ className }: P) => (<svg {...base(className)}><path d="M7 17 17 7M8 7h9v9" /></svg>);
export const Phone = ({ className }: P) => (<svg {...base(className)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>);
export const Mail = ({ className }: P) => (<svg {...base(className)}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>);
export const Pin = ({ className }: P) => (<svg {...base(className)}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>);
export const Clock = ({ className }: P) => (<svg {...base(className)}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>);
export const Globe = ({ className }: P) => (<svg {...base(className)}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.5 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.5-3.5-8.5s1-5.9 3.5-8.5Z" /></svg>);
export const Share = ({ className }: P) => (<svg {...base(className)}><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1" /></svg>);
export const Instagram = ({ className }: P) => (<svg {...base(className)}><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></svg>);
export const Car = ({ className }: P) => (<svg {...base(className)}><path d="M4 16V11l2-5h12l2 5v5M4 16h16M4 16v2.5M20 16v2.5" /><circle cx="7.5" cy="13" r="0.8" /><circle cx="16.5" cy="13" r="0.8" /></svg>);
export const Door = ({ className }: P) => (<svg {...base(className)}><path d="M6 21V4h12v17M3 21h18M14 12.5v.5" /></svg>);
export const Gift = ({ className }: P) => (<svg {...base(className)}><rect x="3.5" y="9" width="17" height="11.5" rx="1" /><path d="M2.5 9h19M12 9v11.5M12 9C10 4 6 5 7 7.5 7.6 9 12 9 12 9Zm0 0c2-5 6-4 5-1.5C16.4 9 12 9 12 9Z" /></svg>);
export const Expand = ({ className }: P) => (<svg {...base(className)}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>);
export const Layers = ({ className }: P) => (<svg {...base(className)}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></svg>);
export const Grid = ({ className }: P) => (<svg {...base(className)}><rect x="4" y="4" width="6.5" height="6.5" /><rect x="13.5" y="4" width="6.5" height="6.5" /><rect x="4" y="13.5" width="6.5" height="6.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" /></svg>);
export const List = ({ className }: P) => (<svg {...base(className)}><path d="M4 6.5h16M4 12h16M4 17.5h16" /></svg>);

export function WhatsApp({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.63c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.75 10.63-10.6 10.63Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.62 9.62 0 0 1-1.78-2.2c-.19-.32-.02-.5.14-.65.14-.15.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/** Kronic City mark: the dome's diagrid inside its elliptical rim. */
export function Mark({ className }: P) {
  return (
    <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" className={className}>
      <ellipse cx="20" cy="14" rx="18.5" ry="12.5" />
      <clipPath id="rk-mark"><ellipse cx="20" cy="14" rx="18.5" ry="12.5" /></clipPath>
      <g clipPath="url(#rk-mark)" strokeWidth="0.9">
        <path d="M-4 14 10 0M2 28 30 0M12 28 40 0M22 28 44 6M-4 14 10 28M2 0l28 28M12 0l28 28M22 0l22 22" />
      </g>
    </svg>
  );
}
