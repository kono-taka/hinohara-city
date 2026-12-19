"use client";

import type { ComponentProps } from "react";
import MichiWorld from "./MichiWorld";
import { meander } from "./michi-world-chikei";
import UnitPath from "./UnitPath";

/** こみちの ある 道(おかね・じょうほう)を ワールドマップの 上に。こみち 1つ = エリア 1つ(michi-world-sozai.ts の TERM_ROUTES)。road が ない ときは ふつうの みち */
export default function HashiraWorld({ road, ...p }: { road?: string } & Omit<ComponentProps<typeof UnitPath>, "sway">) {
  if (!road) return <UnitPath {...p} />;
  return (
    <MichiWorld road={road}>
      <UnitPath {...p} sway={meander} />
    </MichiWorld>
  );
}
