"use client";

import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/components/cart/CartProvider";
import { IntegrationProvider } from "@/components/IntegrationContext";
import type { IntegrationStatus } from "@/lib/integrations";

export function Providers({ integrations, children }: { integrations: IntegrationStatus; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <IntegrationProvider value={integrations}>
        <CartProvider>{children}</CartProvider>
      </IntegrationProvider>
    </MotionConfig>
  );
}
