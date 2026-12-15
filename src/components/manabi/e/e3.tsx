import { Pict, Tag, INK, GREEN } from "./kit";

/* 3年 理科の 名前を指した絵。id は「単元-何の絵か」 */

/** こん虫の体: あたま・むね・はら、あし6本はむねから、しょっ角 */
function KonchuKarada({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="こん虫の 体は あたま・むね・はらの 3つに 分かれ、むねから あしが 6本 出て いる。" caption={caption}>
      {/* あし(むねから 左右3本ずつ) */}
      <g stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M150 118L128 82L112 70" /><path d="M160 120L160 76L150 58" /><path d="M170 118L190 84L204 70" />
        <path d="M150 132L128 166L112 182" /><path d="M160 134L160 176L150 196" /><path d="M170 132L190 168L204 182" />
      </g>
      {/* しょっ角 */}
      <g stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round">
        <path d="M96 116Q80 96 70 80" /><path d="M96 132Q80 152 70 168" />
      </g>
      {/* あたま・むね・はら */}
      <ellipse cx={108} cy={124} rx={16} ry={15} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <ellipse cx={160} cy={125} rx={30} ry={20} fill="#7a6238" stroke={INK} strokeWidth={2} />
      <ellipse cx={240} cy={125} rx={52} ry={26} fill={GREEN} stroke={INK} strokeWidth={2} />
      <g stroke={INK} strokeWidth={1.4} opacity={0.5}>
        <path d="M214 102V148" /><path d="M234 100V150" /><path d="M254 101V149" /><path d="M274 106V144" />
      </g>
      <Tag x={60} y={40} to={[106, 116]} anchor="middle">あたま</Tag>
      <Tag x={160} y={30} to={[160, 112]} anchor="middle">むね</Tag>
      <Tag x={262} y={40} to={[246, 110]} anchor="middle">はら</Tag>
      <Tag x={20} y={210} to={[72, 166]}>しょっかく</Tag>
      <Tag x={226} y={214} to={[196, 176]}>あし(6本)</Tag>
    </Pict>
  );
}

export const E3 = {
  "konchu-karada": KonchuKarada,
};
