/* A single inline SVG set — keeps the bundle free of an icon dependency. */
const paths = {
  search: 'M21 21l-4.35-4.35M19 11a8 8 0 11-16 0 8 8 0 0116 0z',
  cart: 'M3 3h2l.4 2M7 13h10l3-8H5.4M7 13L5.4 5M7 13l-.7 3.5A1 1 0 007.3 18H19M9 21a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z',
  heart: 'M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 000-7.8z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M18 6L6 18M6 6l12 12',
  chevronRight: 'M9 6l6 6-6 6',
  chevronLeft: 'M15 6l-6 6 6 6',
  chevronDown: 'M6 9l6 6 6-6',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  truck: 'M1 3h13v10H1zM14 8h4l3 3v2h-7M5.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm11 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  headset: 'M4 14v-3a8 8 0 1116 0v3M4 14a2 2 0 002 2h1v-5H6a2 2 0 00-2 2zm16 0a2 2 0 00-2-2h-1v5h1a2 2 0 002-2zm-2 4v1a3 3 0 01-3 3h-3',
  tag: 'M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-7.2-7.2A2 2 0 013 12V4a1 1 0 011-1h8a2 2 0 011.4.6l7.2 7.2a2 2 0 010 2.6zM7.5 7.5h.01',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
  phone: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.2a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z',
  mail: 'M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm0 2l8 6 8-6',
  pin: 'M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z',
  clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zm0-15v5l4 2',
  check: 'M20 6L9 17l-5-5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  trash: 'M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m2 0v14a1 1 0 01-1 1H7a1 1 0 01-1-1V6h13M10 11v6M14 11v6',
  grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
  spark: 'M12 2l1.8 5.6L19.5 9l-4.4 3.6 1.4 5.7L12 15l-4.5 3.3 1.4-5.7L4.5 9l5.7-1.4z',
  package: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8',
  store: 'M3 9l2-6h14l2 6M3 9v11a1 1 0 001 1h16a1 1 0 001-1V9M3 9h18M9 21v-7h6v7',
  filter: 'M3 5h18M7 12h10M10 19h4',
  refresh: 'M21 12a9 9 0 11-3-6.7M21 4v5h-5',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
  whatsapp: 'M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.7.9c-.2.2-.4.3-.7.1a8 8 0 01-3.9-3.9c-.1-.3 0-.5.2-.7l.8-.7c.2-.2.2-.4.1-.7l-1-2.2c-.2-.4-.4-.4-.7-.4-.9 0-2.2 1-2.2 2.5 0 1.8 1.3 3.6 1.5 3.8a11 11 0 004.4 3.9c2.2 1 3 .8 3.6.7.7-.1 2-1 2.2-1.8.2-.8.2-1.1 0-1.2zM12 22a10 10 0 118.5-4.7L22 22l-4.8-1.4A10 10 0 0112 22z',
  facebook: 'M15 3h-2.5A4.5 4.5 0 008 7.5V10H5.5v4H8v8h4v-8h3l1-4h-4V7.5A.5.5 0 0112.5 7H15z',
  instagram: 'M16 3H8a5 5 0 00-5 5v8a5 5 0 005 5h8a5 5 0 005-5V8a5 5 0 00-5-5zm-4 5.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM17.5 6.5h.01',
  x: 'M4 4l16 16M20 4L4 20',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zm10 3a3 3 0 100-6 3 3 0 000 6z',
  leaf: 'M11 20A7 7 0 014 13c0-6 7-9 16-10 0 9-3 16-9 17zM4 20c1-4 4-7 8-8',
};

export default function Icon({ name, className = 'h-5 w-5', filled = false, strokeWidth = 1.9, ...rest }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path d={d} />
    </svg>
  );
}
