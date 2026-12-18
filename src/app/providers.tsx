"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AutocompleteProvider } from "@/context/AutocompleteContext";

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <AutocompleteProvider>{children}</AutocompleteProvider>
    </QueryClientProvider>
  );
}
