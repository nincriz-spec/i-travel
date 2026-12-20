// Small gold line icons (they replace emojis in the luxe design).
const PATHS = {
  ticket: "M3 8h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z M14 8v10",
  hotel: "M3 20V9l9-5 9 5v11 M9 20v-6h6v6",
  signal: "M5 10a10 10 0 0 1 14 0 M8 13.5a6 6 0 0 1 8 0 M12 17h.01",
  car: "M4 16v-5l2-5h12l2 5v5z M7 16v2 M17 16v2 M4 11h16",
};

function LineIcon({ name, size = 26 }) {
  return (
    <svg
      className="line-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

export default LineIcon;
