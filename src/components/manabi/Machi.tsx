"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { characterInner } from "@/lib/hinopon/art";
import { DISTRICTS, PIECE_NAME, SEEN_KEY, pieceOf, type District, type LandmarkKind, type PieceKind } from "@/lib/manabi/machi";
import { useProgress } from "@/lib/manabi/progress";
import { cardsOf } from "@/lib/manabi/nakama-card";
import { bun } from "./bun";
import "./machi.css";

/*
 * がくねんの まち。単元を おえるたびに、教科の かくに ものが 1つ ふえて、まちが にぎやかに なる。
 * 絵は すべて 手づくりの SVG。線は 黒に せず、かくの こい 色で なぞる(なかまの 絵と 同じ)。
 * ふえる ものは 下が 地面(y=0)、高さ 24 くらいまでに 描く。
 */

type Ln = { stroke: string; strokeWidth: number; strokeLinejoin: "round"; strokeLinecap: "round" };
const ln = (c: string, w = 1.6): Ln => ({ stroke: c, strokeWidth: w, strokeLinejoin: "round", strokeLinecap: "round" });

const SKIN = "#ffd9b8";
const LEAF = "#5cc46a";
const LEAF2 = "#3fa653";
const WOOD = "#b7794a";
const WALL = "#fffaf0";

/** ふえる もの。c=かくの 色、d=こい 色(線) */
export function pieceArt(k: PieceKind, c: string, d: string, seed = 0): ReactNode {
  const s = ln(d);
  switch (k) {
    case "tree":
      return (
        <g>
          <path d="M0 0v-8" {...ln(d, 2.4)} stroke={WOOD} />
          <path d="M-8-9c-3-5 1-11 6-10 1-5 8-5 9 0 5 0 7 7 3 10-1 3-6 4-9 2-3 2-8 1-9-2z" fill={seed % 2 ? LEAF : LEAF2} {...s} />
          <circle cx={-2} cy={-14} r={1.4} fill="#fff" opacity={0.6} />
        </g>
      );
    case "flower": {
      const col = ["#ff7aa8", "#ffd23f", "#ff9f1c", "#b07cff"][seed % 4];
      return (
        <g>
          <path d="M0 0v-9M0-4c3-1 5-3 5-5-3 0-5 2-5 5z" {...s} fill={LEAF} />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.6} cy={-12 + Math.sin((a * Math.PI) / 180) * 3.6} r={2.8} fill={col} {...ln(d, 1.1)} />
          ))}
          <circle cx={0} cy={-12} r={2.2} fill="#fff3b0" {...ln(d, 1.1)} />
        </g>
      );
    }
    case "person": {
      const shirt = ["#ffd23f", "#ff7aa8", "#5ab0ff", "#7ad18a"][seed % 4];
      const hair = ["#5a3a28", "#2e2a3a", "#8a5a2b"][seed % 3];
      return (
        <g>
          <path d="M-3 0v-5M3 0v-5" {...ln(d, 2)} />
          <path d="M-6-5c0-6 2-9 6-9s6 3 6 9z" fill={shirt} {...s} />
          <circle cx={0} cy={-18} r={5} fill={SKIN} {...s} />
          <path d="M-5-19c0-4 2-6 5-6s5 2 5 6c-2-2-6-3-10 0z" fill={hair} {...ln(d, 1.1)} />
          <circle cx={-1.8} cy={-17.5} r={0.8} fill={d} />
          <circle cx={1.8} cy={-17.5} r={0.8} fill={d} />
        </g>
      );
    }
    case "house": {
      const roof = ["#ff7a59", "#5a8dee", "#3fbf9b", "#c77dff"][seed % 4];
      return (
        <g>
          <rect x={-9} y={-12} width={18} height={12} fill={WALL} {...s} />
          <path d="M-11-11 0-21l11 10z" fill={roof} {...s} />
          <rect x={-2.5} y={-7} width={5} height={7} fill={WOOD} {...ln(d, 1.1)} />
          <rect x={4} y={-9} width={3.5} height={3.5} fill="#bfe3ff" {...ln(d, 1)} />
        </g>
      );
    }
    case "stall": {
      const aw = ["#ff5a4e", "#3a5bff", "#ffb020"][seed % 3];
      return (
        <g>
          <rect x={-10} y={-10} width={20} height={10} fill={WALL} {...s} />
          <path d="M-12-10l2-7h20l2 7z" fill="#fff" {...s} />
          <path d="M-8-17l-1.4 7M-2.7-17l-.5 7M2.7-17l.5 7M8-17l1.4 7" stroke={aw} strokeWidth={3.2} />
          <path d="M-12-10l2-7h20l2 7z" fill="none" {...s} />
          <circle cx={-5} cy={-6} r={2} fill="#ff9f1c" />
          <circle cx={0} cy={-6} r={2} fill="#ff5a4e" />
          <circle cx={5} cy={-6} r={2} fill={LEAF} />
        </g>
      );
    }
    case "books":
      return (
        <g>
          <rect x={-9} y={-20} width={18} height={20} rx={1.5} fill={WOOD} {...s} />
          <path d="M-9-10h18" {...s} />
          {[-7, -4, -1, 2, 5].map((x, i) => (
            <rect key={x} x={x} y={i % 2 ? -18 : -17} width={2.6} height={i % 2 ? 7 : 6} fill={["#ff5a4e", "#5a8dee", "#ffd23f", "#3fbf9b", "#c77dff"][i]} />
          ))}
          {[-7, -3.5, 0, 3.5].map((x, i) => (
            <rect key={x} x={x} y={-8} width={3} height={i % 2 ? 7 : 6} fill={["#3fbf9b", "#ff9f1c", "#5a8dee", "#ff7aa8"][i]} transform={i === 3 ? "rotate(12 5 -4)" : undefined} />
          ))}
        </g>
      );
    case "bench":
      return (
        <g>
          <path d="M-9 0v-6M9 0v-6M-11-6h22M-10-9h20M-10-12h20" {...ln(d, 1.8)} />
          <path d="M-10-12h20M-10-9h20" stroke={WOOD} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      );
    case "balloon": {
      const col = ["#ff5a4e", "#ffd23f", "#5ab0ff", "#ff7aa8"][seed % 4];
      return (
        <g>
          <path d="M0 0c-2-4 2-7 0-11" fill="none" {...ln(d, 1)} />
          <ellipse cx={0} cy={-17} rx={5.5} ry={6.5} fill={col} {...s} />
          <ellipse cx={-2} cy={-19} rx={1.4} ry={2} fill="#fff" opacity={0.7} />
        </g>
      );
    }
    case "cabbage":
      return (
        <g>
          <ellipse cx={0} cy={-6} rx={9} ry={6.5} fill="#a5e07a" {...s} />
          <path d="M-5-6c2-4 8-4 10 0M-2-3c1-3 4-3 5 0" fill="none" {...ln(d, 1.1)} />
        </g>
      );
    case "sunflower":
      return (
        <g>
          <path d="M0 0v-14M0-6c-4 0-6-2-6-4 3 0 5 1 6 4z" fill={LEAF} {...s} />
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <ellipse key={i} cx={Math.cos(a) * 5} cy={-18 + Math.sin(a) * 5} rx={2.6} ry={1.6} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 5} ${-18 + Math.sin(a) * 5})`} fill="#ffd23f" {...ln(d, 0.9)} />;
          })}
          <circle cx={0} cy={-18} r={3.4} fill="#8a5a2b" {...ln(d, 1)} />
        </g>
      );
    case "butterfly":
      return (
        <g transform="translate(0 -14)">
          <path d="M0 0c-3-6-10-6-9-1 1 3 6 3 9 1zM0 0c3-6 10-6 9-1-1 3-6 3-9 1zM0 0c-2 3-7 6-7 3 0-2 4-3 7-3zM0 0c2 3 7 6 7 3 0-2-4-3-7-3z" fill={["#ffb020", "#ff7aa8", "#7ac8ff"][seed % 3]} {...ln(d, 1.1)} />
          <path d="M0-3v6" {...ln(d, 1.6)} />
        </g>
      );
    case "chicken":
      return (
        <g>
          <path d="M-2 0v-3M2 0v-3" {...ln("#ff9f1c", 1.6)} />
          <path d="M-8-9c0-4 4-6 8-5l2-4c3-1 6 1 5 4l-2 1c1 4-1 9-7 10-4 0-6-2-6-6z" fill="#fff" {...s} />
          <path d="M3-19c0-2 2-3 3-1 1-2 3-1 2 1" fill="#ff5a4e" {...ln(d, 0.9)} />
          <path d="M8-14l3 1-3 1" fill="#ffb020" {...ln(d, 0.9)} />
          <circle cx={5} cy={-15} r={0.9} fill={d} />
        </g>
      );
    case "note":
      return (
        <g transform="translate(0 -6)">
          <path d="M-3-1v-14l9-3v14" fill="none" {...ln(d, 1.8)} />
          <ellipse cx={-5} cy={-1} rx={3} ry={2.2} fill={d} />
          <ellipse cx={4} cy={-4} rx={3} ry={2.2} fill={d} />
        </g>
      );
    case "drum":
      return (
        <g>
          <path d="M-8-3v-10h16v10c0 3-16 3-16 0z" fill="#ff5a4e" {...s} />
          <ellipse cx={0} cy={-13} rx={8} ry={3} fill="#fff7e0" {...s} />
          <path d="M-8-9l4 5 4-5 4 5 4-5" fill="none" {...ln("#fff", 1.2)} />
          <path d="M4-16l6-6M-3-16l-5-6" {...ln(WOOD, 1.8)} />
        </g>
      );
    case "ball":
      return (
        <g>
          <circle cx={0} cy={-6} r={6} fill="#fff" {...s} />
          <path d="M0-9l3 2-1 3h-4l-1-3z" fill={d} />
        </g>
      );
    case "flag":
      return (
        <g>
          <path d="M-5 0v-22" {...ln(d, 1.8)} />
          <path d="M-5-22h12l-3 4 3 4h-12z" fill={["#ffd23f", "#ff5a4e", "#5ab0ff"][seed % 3]} {...s} />
        </g>
      );
    case "bus":
      return (
        <g>
          <rect x={-12} y={-14} width={24} height={11} rx={3} fill="#ffd23f" {...s} />
          <path d="M-9-11h4v4h-4zM-3-11h4v4h-4zM3-11h4v4h-4z" fill="#bfe3ff" {...ln(d, 0.9)} />
          <circle cx={-6} cy={-3} r={2.6} fill="#4a4e6a" {...s} />
          <circle cx={6} cy={-3} r={2.6} fill="#4a4e6a" {...s} />
        </g>
      );
    case "post":
      return (
        <g>
          <path d="M0 0v-7" {...ln(d, 2)} />
          <rect x={-5} y={-19} width={10} height={12} rx={3} fill="#ff4b3e" {...s} />
          <path d="M-3-15h6" {...ln("#fff", 1.4)} />
        </g>
      );
    case "frog":
      return (
        <g>
          <ellipse cx={0} cy={-4} rx={7} ry={4.5} fill="#7ad14a" {...s} />
          <circle cx={-3.5} cy={-8} r={2.6} fill="#7ad14a" {...s} />
          <circle cx={3.5} cy={-8} r={2.6} fill="#7ad14a" {...s} />
          <circle cx={-3.5} cy={-8.3} r={1} fill={d} />
          <circle cx={3.5} cy={-8.3} r={1} fill={d} />
          <path d="M-2-3q2 1.5 4 0" fill="none" {...ln(d, 1)} />
        </g>
      );
    case "train":
      return (
        <g>
          <path d="M-13 0h26" {...ln("#8a8fa8", 1.4)} />
          <rect x={-12} y={-15} width={24} height={13} rx={4} fill="#5ab0ff" {...s} />
          <path d="M-12-6h24" {...ln("#fff", 2)} />
          <rect x={-8} y={-12} width={5} height={4} fill="#fff" {...ln(d, 0.9)} />
          <rect x={-1} y={-12} width={5} height={4} fill="#fff" {...ln(d, 0.9)} />
          <circle cx={-6} cy={-1.5} r={1.8} fill="#4a4e6a" />
          <circle cx={6} cy={-1.5} r={1.8} fill="#4a4e6a" />
        </g>
      );
    case "laundry":
      return (
        <g>
          <path d="M-11 0v-20M11 0v-20M-11-18q11 3 22 0" fill="none" {...ln(d, 1.4)} />
          <path d="M-8-17h6v3l-1 1v5h-4v-5l-1-1z" fill="#ff9fb8" {...ln(d, 1)} />
          <path d="M2-16h7v8h-7z" fill="#9fd0ff" {...ln(d, 1)} />
        </g>
      );
    case "biwa":
      return (
        <g>
          <path d="M0 0v-8" {...ln(WOOD, 2.4)} />
          <path d="M-9-10c-2-6 3-11 9-11s11 5 9 11c-3 3-15 3-18 0z" fill="#3f8f4a" {...s} />
          {[[-4, -12], [1, -15], [4, -11], [-1, -9]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.2} fill="#ffb020" {...ln(d, 0.8)} />
          ))}
        </g>
      );
    case "lamp":
      return (
        <g>
          <path d="M0 0v-18" {...ln(d, 1.8)} />
          <path d="M-4-18h8l-2-5h-4z" fill="#fff3b0" {...s} />
          <circle cx={0} cy={-20} r={5} fill="#fff3b0" opacity={0.45} />
        </g>
      );
    case "bird":
      return (
        <g transform="translate(0 -12)">
          <path d="M-6 0c0-5 4-7 8-6 3 1 4 3 4 5-2 3-6 4-9 3z" fill={["#5ab0ff", "#ffd23f", "#ff9f8a"][seed % 3]} {...s} />
          <path d="M6-1l3 0.8-3 1" fill="#ffb020" {...ln(d, 0.8)} />
          <circle cx={3} cy={-2} r={0.9} fill={d} />
          <path d="M-2 0c1-3 4-3 5-1" fill="none" {...ln(d, 1)} />
        </g>
      );
  }
}

/** まんなかの たてもの。下まんなかが (0,0)、幅 56・高さ 52 くらい */
export function landmarkArt(k: LandmarkKind, x: District): ReactNode {
  const s = ln(x.deep, 1.8);
  switch (k) {
    case "library":
      return (
        <g>
          <rect x={-24} y={-30} width={48} height={30} fill={WALL} {...s} />
          <path d="M-28-30 0-46l28 16z" fill={x.color} {...s} />
          {[-17, -6, 5, 16].map((cx) => <path key={cx} d={`M${cx - 2}-26v22M${cx + 2}-26v22`} {...ln(x.deep, 1.2)} />)}
          <path d="M-6-38h12v-2c-3-1-6-1-6 1 0-2-3-2-6-1z" fill="#fff" {...ln(x.deep, 1.1)} />
          <rect x={-4} y={-10} width={8} height={10} fill={WOOD} {...ln(x.deep, 1.2)} />
        </g>
      );
    case "shops":
      return (
        <g>
          {[-16, 8].map((ox, i) => (
            <g key={ox} transform={`translate(${ox} 0)`}>
              <rect x={-10} y={i ? -34 : -28} width={20} height={i ? 34 : 28} fill={WALL} {...s} />
              <path d={`M-12 ${i ? -22 : -18}h24l-2 6h-20z`} fill={i ? "#ffd23f" : x.color} {...s} />
              <rect x={-6} y={-10} width={12} height={10} fill="#bfe3ff" {...ln(x.deep, 1.2)} />
            </g>
          ))}
          <rect x={-2} y={-46} width={18} height={9} rx={2} fill="#fff" {...ln(x.deep, 1.2)} />
          <path d="M2-41.5h10" {...ln(x.color, 2)} />
        </g>
      );
    case "greenhouse":
      return (
        <g>
          <path d="M-24 0v-18c0-14 48-14 48 0v18z" fill="#e6fbf7" {...s} />
          <path d="M-12 0v-26M0 0v-29M12 0v-26M-24-14h48" fill="none" {...ln(x.deep, 1.1)} />
          <path d="M-20-2c2-5 6-5 8 0M4-2c2-6 7-6 9 0" fill={LEAF} {...ln(x.deep, 1.1)} />
          <circle cx={-5} cy={-6} r={2.4} fill="#ff5a4e" />
          <circle cx={18} cy={-5} r={2.4} fill="#ff5a4e" />
        </g>
      );
    case "stage":
      return (
        <g>
          <rect x={-26} y={-10} width={52} height={10} fill={WOOD} {...s} />
          <path d="M-26-10v-26h52v26" fill="none" {...s} />
          <path d="M-26-36h52v6c-8 4-18 4-26 0-8 4-18 4-26 0z" fill={x.color} {...s} />
          <path d="M-26-30c4 8 6 14 6 20h-6zM26-30c-4 8-6 14-6 20h6z" fill={x.color} {...ln(x.deep, 1.2)} />
          <path d="M-4-18v-8l8-2v8" fill="none" {...ln(x.deep, 1.4)} />
          <circle cx={-5.5} cy={-18} r={1.8} fill={x.deep} />
          <circle cx={2.5} cy={-20} r={1.8} fill={x.deep} />
        </g>
      );
    case "fountain":
      return (
        <g>
          <ellipse cx={0} cy={-5} rx={24} ry={6} fill="#bfe3ff" {...s} />
          <path d="M-24-5v3c0 4 48 4 48 0v-3" fill="none" {...s} />
          <path d="M-2-8v-14h4v14" fill="#fff" {...s} />
          <path d="M0-24c-6-8-14-6-16 2M0-24c6-8 14-6 16 2M0-24c0-8 0-12 0-16" fill="none" {...ln("#5ab0ff", 2)} />
          <circle cx={0} cy={-42} r={2} fill="#5ab0ff" />
        </g>
      );
    case "goal":
      return (
        <g>
          <path d="M-24 0v-26h48v26" fill="none" {...ln(x.deep, 2.2)} />
          <path d="M-24-26l6-6h36l6 6M-18-32v26M18-32v26" fill="none" {...ln(x.deep, 1.1)} />
          {[-16, -8, 0, 8, 16].map((cx) => <path key={cx} d={`M${cx}-26v26`} {...ln("#a3a8c3", 0.8)} />)}
          {[-18, -10, -2].map((cy) => <path key={cy} d={`M-24 ${cy}h48`} {...ln("#a3a8c3", 0.8)} />)}
        </g>
      );
    case "hall":
      return (
        <g>
          <rect x={-26} y={-26} width={52} height={26} fill={WALL} {...s} />
          <path d="M-30-26h60l-6-10h-48z" fill={x.color} {...s} />
          <path d="M-5-15c-3-3 0-7 3-5 1 1 2 1 2 1s1 0 2-1c3-2 6 2 3 5l-5 4z" fill={x.color} {...ln(x.deep, 1)} />
          <rect x={-20} y={-20} width={8} height={7} fill="#bfe3ff" {...ln(x.deep, 1.1)} />
          <rect x={12} y={-20} width={8} height={7} fill="#bfe3ff" {...ln(x.deep, 1.1)} />
          <rect x={-5} y={-9} width={10} height={9} fill={WOOD} {...ln(x.deep, 1.1)} />
        </g>
      );
    case "cityhall":
      return (
        <g>
          <rect x={-24} y={-30} width={48} height={30} fill={WALL} {...s} />
          <rect x={-8} y={-42} width={16} height={12} fill={WALL} {...s} />
          <path d="M0-42v-8" {...ln(x.deep, 1.4)} />
          <path d="M0-50h8l-2 2.5 2 2.5h-8z" fill="#ff5a4e" {...ln(x.deep, 1)} />
          <circle cx={0} cy={-36} r={3} fill="#fff" {...ln(x.deep, 1.1)} />
          {[-18, -9, 5, 14].map((cx) => <rect key={cx} x={cx} y={-24} width={5} height={7} fill="#bfe3ff" {...ln(x.deep, 1)} />)}
          <rect x={-5} y={-11} width={10} height={11} fill="#bfe3ff" {...ln(x.deep, 1.1)} />
        </g>
      );
    case "pond":
      return (
        <g>
          <ellipse cx={-2} cy={-7} rx={22} ry={8} fill="#9fd8ff" {...s} />
          <path d="M-14-8c4 2 8 2 12 0M2-5c4 2 8 2 10 0" fill="none" {...ln("#fff", 1.2)} />
          <path d="M18-8v-26" {...ln(x.deep, 1.8)} />
          <g transform="translate(18 -34)">
            {[0, 90, 180, 270].map((a) => <path key={a} d="M0 0l3-11 4 1z" transform={`rotate(${a + 20})`} fill="#fff" {...ln(x.deep, 1)} />)}
            <circle r={2} fill={x.color} />
          </g>
          <ellipse cx={-10} cy={-8} rx={3.5} ry={1.8} fill={LEAF} {...ln(x.deep, 0.9)} />
        </g>
      );
    case "station":
      return (
        <g>
          <path d="M-28 0h56" {...ln("#8a8fa8", 1.6)} />
          <rect x={-22} y={-26} width={44} height={22} fill={WALL} {...s} />
          <path d="M-26-26h52l-4-8h-44z" fill={x.color} {...s} />
          <circle cx={0} cy={-38} r={5} fill="#fff" {...ln(x.deep, 1.2)} />
          <path d="M0-41v3l2 1" fill="none" {...ln(x.deep, 1)} />
          <rect x={-16} y={-20} width={10} height={8} fill="#bfe3ff" {...ln(x.deep, 1)} />
          <rect x={6} y={-20} width={10} height={8} fill="#bfe3ff" {...ln(x.deep, 1)} />
        </g>
      );
    case "home":
      return (
        <g>
          <rect x={-20} y={-24} width={40} height={24} fill={WALL} {...s} />
          <path d="M-24-22 0-42l24 20z" fill={x.color} {...s} />
          <rect x={10} y={-42} width={6} height={10} fill={WOOD} {...ln(x.deep, 1.1)} />
          <rect x={-14} y={-18} width={10} height={9} fill="#ffe9a8" {...ln(x.deep, 1.1)} />
          <rect x={4} y={-12} width={8} height={12} fill={WOOD} {...ln(x.deep, 1.1)} />
        </g>
      );
    case "biwa":
      return (
        <g>
          <path d="M-8 0v-14" {...ln(WOOD, 3.2)} />
          <path d="M-26-16c-4-10 6-22 18-22s22 10 16 22c-6 5-28 5-34 0z" fill="#3f8f4a" {...s} />
          {[[-18, -22], [-10, -28], [-2, -22], [-12, -18], [4, -27]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={3} fill="#ffb020" {...ln(x.deep, 0.9)} />
          ))}
          <g transform="translate(6 -24) scale(0.5)" dangerouslySetInnerHTML={{ __html: characterInner("hinopon", "happy") }} />
        </g>
      );
  }
}

/* ---------------- まちの 絵 ---------------- */

const W = 360;
const SKY = 64;
const PW = 168; // かくの 幅
const PH = 116; // かくの 高さ
const GAP = 8;
export type MachiArea = { key: string; total: number; ids: string[]; titles?: string[] };

const LM_W = 72; // たてものの 場所(左下)
const LM_H = 60;

/*
 * ふえる ものの 場所。かくの 中に ますを しき、たてものに 近い ものから じゅんに つかう。
 * 数が 少ない かくは 大きく、多い かくは 小さく 描く(いちばん 大きく 入る 大きさを えらぶ)。
 */
function layout(total: number): { scale: number; pts: [number, number][] } {
  for (const scale of [1.2, 1.05, 0.92, 0.8, 0.7]) {
    const sp = 24 * scale + 3;
    const pts: [number, number][] = [];
    for (let y = PH - 9; y >= 34 + 22 * scale; y -= sp) {
      const odd = Math.round((PH - 9 - y) / sp) % 2;
      for (let x = 12 + sp / 2 + (odd ? sp / 2 : 0); x <= PW - 10 - 10 * scale; x += sp) {
        if (x < LM_W + 6 * scale && y > PH - LM_H) continue;
        pts.push([x, y]);
      }
    }
    if (pts.length >= total || scale === 0.7) {
      const lx = 36, ly = PH - 30;
      pts.sort((a, b) => Math.hypot(a[0] - lx, (a[1] - ly) * 1.6) - Math.hypot(b[0] - lx, (b[1] - ly) * 1.6));
      return { scale, pts };
    }
  }
  return { scale: 0.7, pts: [] };
}

function readSeen(): Set<string> | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(SEEN_KEY) ?? "null") as { seen?: string[] } | null;
    return v?.seen ? new Set(v.seen) : null;
  } catch {
    return null;
  }
}

/** 学年の まち(/manabi/chizu/[g]) */
export default function Machi({ grade, areas }: { grade: number; areas: MachiArea[] }) {
  const { units } = useProgress();
  const done = useMemo(() => new Set(areas.flatMap((a) => a.ids.filter((id) => units[id]?.done))), [areas, units]);
  // あたらしく ふえた もの(まえに まちを 見た ときに なかった もの)
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (done.size === 0) return;
    const seen = readSeen();
    // はじめて 見る ときは、いま ある ものを ぜんぶ「見た」に する(いっぺんに 光らせない)
    const nu = seen ? [...done].filter((id) => !seen.has(id)) : [];
    const t1 = window.setTimeout(() => setFresh(new Set(nu)), 0);
    const t2 = window.setTimeout(() => {
      try {
        const all = new Set([...(readSeen() ?? []), ...done]);
        window.localStorage.setItem(SEEN_KEY, JSON.stringify({ seen: [...all] }));
      } catch {
        /* のこせなくても 絵は 出る */
      }
    }, 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [done]);

  const rows = Math.ceil(areas.length / 2);
  const H = SKY + rows * (PH + GAP) + GAP;
  const got = done.size;
  // いちばん あたらしく ふえた もの(何が どこに ふえたかを 絵と ことばで 見せる。「1こ ふえた」だけでは わからない)
  const latest = useMemo(() => {
    let best: { key: string; i: number; title?: string; at: number; id: string } | null = null;
    for (const a of areas)
      a.ids.forEach((id, i) => {
        const at = units[id]?.done;
        if (at && (!best || at > best.at)) best = { key: a.key, i, title: a.titles?.[i], at, id };
      });
    return best as { key: string; i: number; title?: string; at: number; id: string } | null;
  }, [areas, units]);
  const cards = areas.flatMap((a) => {
    const k = a.ids.filter((id) => done.has(id)).length;
    return cardsOf(grade, a.key, a.total).map((c) => k >= c.need);
  });

  return (
    <figure className="mc" id="machi">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`${grade}ねんせいの まち。たんげんを 1つ おえるごとに、まちに ものが 1つ ふえる`}>
        <defs>
          <linearGradient id="mc-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe6ff" />
            <stop offset="1" stopColor="#eef8ff" />
          </linearGradient>
        </defs>
        {/* そら と 日野原の 山 */}
        <rect width={W} height={H} fill="#e9f4d9" />
        <rect width={W} height={SKY + 4} fill="url(#mc-sky)" />
        <circle cx={318} cy={20} r={11} fill="#ffe27a" />
        <path d={`M0 ${SKY}L0 40 C30 22 60 20 92 36 C120 14 160 10 196 34 C226 22 262 24 300 40 C320 32 340 32 360 40 L360 ${SKY}z`} fill="#8fd18b" stroke="#4f9b57" strokeWidth={1.6} strokeLinejoin="round" />
        <path d={`M0 ${SKY}L0 52 C40 42 80 46 120 54 C170 44 230 44 270 54 C300 48 330 48 360 52 L360 ${SKY}z`} fill="#b5e08f" />
        <path d="M48 16c3-3 8-3 10 0 3-1 6 1 5 3h-17c-1-2 0-3 2-3zM150 12c3-3 9-3 11 0 3-1 6 1 5 3h-18c-1-2 0-3 2-3z" fill="#fff" />
        {/* みち */}
        <rect x={0} y={SKY} width={W} height={H - SKY} fill="#e9f4d9" />
        <path d={`M${W / 2} ${SKY}V${H}`} stroke="#f3e6c8" strokeWidth={GAP + 2} />
        {areas.map((a, n) => {
          const d = DISTRICTS[a.key];
          if (!d) return null;
          const col = n % 2;
          const row = Math.floor(n / 2);
          const x0 = GAP + col * (PW + GAP);
          const y0 = SKY + GAP + row * (PH + GAP);
          const k = a.ids.filter((id) => done.has(id)).length;
          const { scale, pts } = layout(a.ids.length);
          return (
            <a key={a.key} href={`#cz-${a.key}`} aria-label={`${d.place}。${a.total}こ ちゅう ${k}こ ふえた`} className="mc-area">
              <g transform={`translate(${x0} ${y0})`}>
                <rect width={PW} height={PH} rx={14} fill={d.soft} stroke={d.color} strokeWidth={2} />
                <rect x={8} y={7} width={Math.min(PW - 60, 14 + d.place.length * 14)} height={22} rx={11} fill={d.color} />
                <text x={15} y={23} fontSize={14} fontWeight={900} fill="#fff">{d.place}</text>
                <text x={PW - 10} y={23} fontSize={13} fontWeight={900} fill={d.deep} textAnchor="end">{k}/{a.total}</text>
                {/* まんなかの たてもの。まだ 1つも ない ときは うすく */}
                <g transform={`translate(36 ${PH - 10})`} className={k > 0 ? "mc-lm on" : "mc-lm"}>
                  <ellipse cx={0} cy={1} rx={30} ry={4} fill={d.color} opacity={0.18} />
                  {landmarkArt(d.landmark, d)}
                </g>
                {a.ids.map((id, i) => {
                  const [sx, sy] = pts[i % pts.length];
                  const on = done.has(id);
                  if (!on) return <ellipse key={id} cx={sx} cy={sy - 1} rx={4 * scale} ry={1.6 * scale} fill={d.color} opacity={0.3} />;
                  return (
                    <g key={id} transform={`translate(${sx} ${sy}) scale(${scale * 0.9})`}>
                      {/* いちばん あたらしい ものは まるで かこむ(下の ことばと つなげる) */}
                      {latest?.id === id && <circle className="mc-hi" cx={0} cy={-11} r={16} fill="#fff" stroke={d.deep} strokeWidth={1.6} strokeDasharray="3 3" />}
                      <g className={fresh.has(id) ? "mc-p new" : "mc-p"}>{pieceArt(pieceOf(a.key, i), d.color, d.deep, i)}</g>
                    </g>
                  );
                })}
              </g>
            </a>
          );
        })}
        {areas.length % 2 === 1 && (
          <g transform={`translate(${GAP + PW + GAP} ${SKY + GAP + (rows - 1) * (PH + GAP)})`} aria-hidden="true">
            <path d={`M0 ${PH * 0.62}C40 ${PH * 0.5} 90 ${PH * 0.75} ${PW} ${PH * 0.6}`} fill="none" stroke="#9fd8ff" strokeWidth={10} strokeLinecap="round" />
            {[[24, 44, 1.3], [62, 36, 1.1], [112, 46, 1.4], [148, 38, 1], [40, 112, 1.2], [96, 108, 1.5], [146, 112, 1.1]].map(([x, y, sc], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>{pieceArt("tree", "#5cc46a", "#3a8a48", i)}</g>
            ))}
          </g>
        )}
      </svg>
      <figcaption className="mc-cap" aria-live="polite">
        {latest && DISTRICTS[latest.key] ? (
          <>
            <span className="mc-last">
              <MachiPiece k={latest.key} i={latest.i} size={56} />
              <span>
                {latest.title && <small>{bun(`「${latest.title}」を おえて`)}</small>}
                <b>{bun(`${DISTRICTS[latest.key].place}に ${PIECE_NAME[pieceOf(latest.key, latest.i)]}が ふえたよ${fresh.has(latest.id) ? "!" : "。"}`)}</b>
              </span>
            </span>
            <span className="mc-rule">たんげんを 1つ おえるたびに、まちに 1つ ふえるよ。</span>
          </>
        ) : got === 0 ? (
          <>たんげんを 1つ おえると、まちに ものが 1つ ふえるよ。</>
        ) : null}
      </figcaption>
      <Link href={`/manabi/card/${grade}`} className="mc-card-link">
        <span className="t">なかまカード</span>
        <span className="n"><b>{cards.filter(Boolean).length}</b> / {cards.length}まい</span>
      </Link>
    </figure>
  );
}

/** 単元の おしまいに 出す、ふえた もの 1つ */
export function MachiPiece({ k, i, size = 72 }: { k: string; i: number; size?: number }) {
  const d = DISTRICTS[k];
  if (!d) return null;
  return (
    <svg viewBox="-16 -28 32 32" width={size} height={size} aria-hidden="true" className="mc-piece">
      <ellipse cx={0} cy={0} rx={13} ry={2.6} fill={d.color} opacity={0.2} />
      {pieceArt(pieceOf(k, i), d.color, d.deep, i)}
    </svg>
  );
}
