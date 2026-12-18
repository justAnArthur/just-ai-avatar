import { h, type VNode } from 'preact';
import type { Node } from './tree.ts';

/** The shared element tree as Preact nodes, for the live avatar; tree.ts stays free of Preact for the still SVG. */
export function toVNode(node: Node | string): VNode | string {
  if (typeof node === 'string') return node;
  return h(node.tag, node.attrs as Record<string, unknown>, ...node.children.map(toVNode));
}
