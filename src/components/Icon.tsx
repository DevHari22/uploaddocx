const PATHS = {
  menu: "M4 6h16M4 12h16M4 18h10",
  close: "M6 6l12 12M18 6L6 18",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  down: "M5 9l7 7 7-7",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  send: "M5 12h13M12 5l7 7-7 7",
  stop: "M7 7h10v10H7z",
  play: "M8 5.500v13l11-6.500z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  sound: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
  soundOff: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.500l5 5M21 9.500l-5 5",
  mic: "M12 3.500a3 3 0 0 0-3 3V11a3 3 0 0 0 6 0V6.500a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21",
  chat: "M4 5.500h16v11H10.500L6 20v-3.500H4z",
  pencil: "M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z",
  expand: "M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4",
  people: "M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 19.500a6.500 6.500 0 0 1 13 0M16 5a3.500 3.500 0 0 1 0 6.500M18 13.800a6.500 6.500 0 0 1 3.500 5.700",
  book: "M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.500 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13",
  picture: "M4 5h16v14H4zM4 16l4.500-4.500L13 16l3-3 4 3.500M15.500 9v.1",
  list: "M4 6.500l1.500 1.500L8 5M4 13.500l1.500 1.500L8 12M11.500 7H20M11.500 14H20M11.500 19H16",
  clock: "M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 7.500V12l3 2",
  target: "M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM8.500 12.200l2.500 2.500 4.700-5",
  dock: "M4 5h16v14H4zM14 5v14",
  trash: "M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7",
} as const;
export function Icon({ name, size = 20 }: { name: keyof typeof PATHS; size?: number }) {
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>;
}
/** Open book with one marked line: the product mark, also used as the tutor's face. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--blue)" />
      <path d="M16 10.5C13.6 8.8 10.6 8.3 7 8.5v14c3.6-.2 6.6.3 9 2 2.4-1.7 5.4-2.2 9-2v-14c-3.6-.2-6.6.3-9 2z" fill="#fff" />
      <path d="M18.7 14.200c1.3-.6 2.6-.8 4-.8M18.7 18.200c1.3-.6 2.6-.8 4-.8" stroke="var(--marker)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 10.500v14" stroke="var(--blue)" strokeWidth="1.5" />
    </svg>
  );
}
