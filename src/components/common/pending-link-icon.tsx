"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLinkStatus } from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PendingLinkIconProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export const PendingLinkIcon = ({
  children,
  delayMs = 150,
  className,
}: PendingLinkIconProps) => {
  const { pending } = useLinkStatus();
  const [showSpinner, setShowSpinner] = useState(false);

  useEffect(() => {
    if (!pending) {
      setShowSpinner(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setShowSpinner(true);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [pending, delayMs]);

  if (showSpinner) {
    return (
      <Loader2
        aria-hidden="true"
        className={cn("h-4 w-4 animate-spin", className)}
      />
    );
  }

  return <>{children}</>;
};
