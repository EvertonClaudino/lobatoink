// Ícones em traço fino da secção Cuidados (desenhados para o site).
const paths = {
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  towel: "M4 5h16v14H4zM4 9h16",
  cream: "M9 3h6v4l2 3v11H7V10l2-3z",
  leaf: "M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l8-8",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2",
  needle: "M14 4l6 6M17 7l-9 9-3 1 1-3 9-9M4 20l2-2",
  waves:
    "M2 9c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 15c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0",
  shirt: "M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.7-2 3-4 3s-3.5-1.3-4-3z",
  scratch: "M7 5c-1 5-1 9 0 14M12 5c-1 5-1 9 0 14M17 5c-1 5-1 9 0 14",
} as const;

export type CareIconName = keyof typeof paths;

export function CareIcon({
  name,
  className,
}: {
  name: CareIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      aria-hidden="true"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}
