"use client";

import Particles from "@/components/Particles";
import RemoteCursors from "@/components/realtime/remote-cursors";
import EasterEggs from "@/components/easter-eggs";
import ElasticCursor from "@/components/ui/ElasticCursor";
import RadialMenu from "@/components/radial-menu/index";
import { useMediaQuery } from "@/hooks/use-media-query";

export default function AppOverlays() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
  const enableDevEffects =
    process.env.NEXT_PUBLIC_ENABLE_DEV_EFFECTS === "true";
  const allowHeavyEffects =
    !isMobile &&
    !prefersReducedMotion &&
    (process.env.NODE_ENV === "production" || enableDevEffects);

  return (
    <>
      {!prefersReducedMotion && (
        <Particles
          className="fixed inset-0 -z-10 animate-fade-in"
          quantity={allowHeavyEffects ? 45 : 18}
        />
      )}
      <RemoteCursors />
      <EasterEggs />
      {allowHeavyEffects && <ElasticCursor />}
      {allowHeavyEffects && <RadialMenu />}
    </>
  );
}
