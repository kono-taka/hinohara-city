import { E3 } from "./e3";
import { E4 } from "./e4";
import { E5 } from "./e5";
import { E6 } from "./e6";
import { CHIZU } from "./chizu";
import { S1 } from "./e-sansu1";
import { S2 } from "./e-sansu2";
import { S3 } from "./e-sansu3";
import { S4 } from "./e-sansu4";
import { S5 } from "./e-sansu5";
import { S6 } from "./e-sansu6";

/* 名前を指した絵の ひとまとめ。単元では {t:"diagram", d:{k:"e", id:"konchu-karada"}} と書く */
const ALL = { ...E3, ...E4, ...E5, ...E6, ...CHIZU, ...S1, ...S2, ...S3, ...S4, ...S5, ...S6 };
export type EId = keyof typeof ALL;

export default function E({ id, caption }: { id: EId; caption?: string }) {
  const C = ALL[id] as (p: { caption?: string }) => React.ReactNode;
  return <C caption={caption} />;
}
