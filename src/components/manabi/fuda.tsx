import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { bun } from "./bun";

/**
 * みちの ふだ(.up-tag)の 文。ふだは せまいので、長い 文節は 途中で 折れる ことが ある(michi-world.css)。
 * その ときに「、」「」」「?」が 1つだけ 次の 行の はじめに 落ちない ように、前の 1字と はなれない かたまりに する。
 */
const TAIL = /([^\s、。!?・」』)][、。!?・」』)]+)/;

function keep(node: ReactNode): ReactNode {
  return Children.map(node, (n) => {
    if (typeof n === "string") return n.split(TAIL).map((t, i) => (i % 2 ? <span key={i} className="up-tail">{t}</span> : t));
    if (!isValidElement(n) || n.type === "ruby") return n;
    const el = n as ReactElement<{ children?: ReactNode }>;
    return el.props.children == null ? n : cloneElement(el, undefined, keep(el.props.children));
  });
}

export const fuda = (text: string): ReactNode => keep(bun(text));
