import type { ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Clean architectural card container with solid border emphasis on hover (no gradients).
 */
export default function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  return (
    <div className={`spotlight-card relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
