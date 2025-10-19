export function Logo({ text = "LinkSpark" }: { text?: string }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LinkSpark Logo"
      role="img"
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="20" x2="200" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(var(--primary))" />
          <stop offset="1" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="Roboto, sans-serif"
        fontSize="32"
        fontWeight="bold"
        fill="url(#logo-gradient)"
        letterSpacing="-1.5"
      >
        {text}
      </text>
    </svg>
  );
}
