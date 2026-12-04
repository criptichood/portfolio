import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export const BrandMark = ({ className }: BrandMarkProps) => {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        width="64"
        height="64"
        rx="15"
        className="fill-on-surface"
      />
      <path
        d="M28 27a9.5 9.5 0 1 0 0 18"
        fill="none"
        className="stroke-surface"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <rect
        x="33.5"
        y="11"
        width="6"
        height="42"
        rx="2"
        className="fill-primary"
      />
      <path
        d="M36.5 35.5v-1a8 8 0 0 1 16 0V46"
        fill="none"
        className="stroke-surface"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
