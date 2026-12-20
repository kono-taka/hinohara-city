"use client";

import type { ComponentProps } from "react";
import MichiWorld, { useMeander } from "./MichiWorld";
import UnitPath from "./UnitPath";

/** こみちの ある 道(おかね・じょうほう)を ワールドマップの 上に。こみち 1つ = エリア 1つ(michi-world-sozai.ts の TERM_ROUTES)。road が ない ときは ふつうの みち */
export default function HashiraWorld({ road, ...p }: { road?: string } & Omit<ComponentProps<typeof UnitPath>, "sway">) {
  if (!road) return <UnitPath {...p} />;
  return (
    <MichiWorld road={road}>
      <OnRoad {...p} />
    </MichiWorld>
  );
}

/** 地図の 道の 線に そって 丸を 置く */
function OnRoad(p: Omit<ComponentProps<typeof UnitPath>, "sway">) {
  // 上の「はらっぱの こみち」は 出さない(たか 12/20「情報の 道なの? はらっぱの こみちなの?」。題の 題を つけない)。進みぐあいは 出す
  return <UnitPath {...p} name="" sway={useMeander()} />;
}
