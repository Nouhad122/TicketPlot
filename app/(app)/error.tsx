"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ErrorState } from "@/components/ui/error-state";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AppError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("[TicketPilot] App error:", error);
  }, [error]);

  return (
    <div>
      <Navbar title="Error" />
      <div className="flex items-center justify-center min-h-[60vh]">
        <ErrorState
          title="Something went wrong"
          description={
            error.message ||
            "An unexpected error occurred. Our team has been notified."
          }
          onRetry={reset}
        />
      </div>
    </div>
  );
}
