"use client";

import { createContext, useContext } from "react";
import type { IntegrationStatus } from "@/lib/integrations";

const Ctx = createContext<IntegrationStatus>({ stripe: "missing", checkoutReady: false, webhook: false, email: "demo" });

export function IntegrationProvider({ value, children }: { value: IntegrationStatus; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useIntegrations = () => useContext(Ctx);
