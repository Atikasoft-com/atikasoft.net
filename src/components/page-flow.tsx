import type { ReactNode } from "react";
import { ParticleFlow } from "@/components/particle-flow";

/** Light purple page background with the particle flow showing through the sections inside it. */
export function PageFlow({ children }: { children: ReactNode }) {
  return (
    <div className="page-flow relative isolate">
      <ParticleFlow />
      {children}
    </div>
  );
}
