type SectionDividerProps = {
  color?: string;
  flip?: boolean;
};

export function SectionDivider({
  color = "var(--neutral-100)",
  flip = false,
}: SectionDividerProps) {
  return (
    <div
      className="w-full overflow-hidden leading-[0]"
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
