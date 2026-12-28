// The logic behind the graph, kept free of page code so it can be tested on its own.

const HTML = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => HTML[c]);

/**
 * How strong each effect is, where 1 is typical.
 * A slider at its starting point changes nothing. Moving it up strengthens its effects, or weakens
 * them if it is marked `reverse` (for example, more financial aid softens the cost of tuition).
 * Each effect also inherits its cause's strength, so a change ripples down the graph.
 */
export function effectStrengths(nodes, assumptions, values) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const result = {};
  const strengthOf = (node) => {
    if (result[node.id] !== undefined) return result[node.id];
    const sliders = assumptions.filter((a) => a.affectedNodes.includes(node.id));
    const total = sliders.reduce((sum, a) => sum + ((values[a.id] ?? a.defaultVal) - a.defaultVal) * (a.reverse ? -1 : 1), 0);
    const own = 1 + (sliders.length ? total / sliders.length : 0) / 100;
    const cause = byId.get(node.parentId);
    result[node.id] = own * (cause ? strengthOf(cause) : 1);
    return result[node.id];
  };
  nodes.forEach(strengthOf);
  return result;
}

export function strengthName(strength) {
  if (strength > 1.15) return 'stronger';
  if (strength < 0.85) return 'weaker';
  return 'typical';
}

/** Places nodes in rows by depth. The graph may be wider than the screen, which then scrolls. */
export function computeLayout(nodes, screenWidth, screenHeight) {
  const rows = [];
  nodes.forEach((n) => (rows[n.depth] ??= []).push(n));
  const widest = Math.max(...rows.map((row) => row?.length ?? 0));
  const column = Math.max(160, Math.min(200, screenWidth / widest));
  const width = Math.max(screenWidth, widest * column);
  const gap = Math.max(112, Math.min(144, (screenHeight - 100) / rows.length));
  const positions = {};
  rows.forEach((row, depth) => row.forEach((node, i) => {
    positions[node.id] = { x: width / 2 + (i - (row.length - 1) / 2) * column, y: 56 + depth * gap };
  }));
  return { positions, width, height: 112 + (rows.length - 1) * gap };
}

/**
 * Turns the AI's answer into a scenario that is safe to draw: one root, unique ids, every node
 * connected to the root, and sliders that point at real nodes. Returns null if too little is left.
 */
export function cleanScenario(ai, question) {
  const root = ai.nodes.find((n) => !n.parentId);
  if (!root) return null;
  const kept = [{ ...root, parentId: null, depth: 0 }];
  // The list grows while it is read, so children of children are reached too. Loops never are.
  for (const parent of kept) {
    for (const n of ai.nodes) {
      if (kept.length >= 12) break;
      if (n.parentId === parent.id && !kept.some((k) => k.id === n.id)) kept.push({ ...n, depth: parent.depth + 1 });
    }
  }
  if (kept.length < 3) return null;
  const ids = new Set(kept.map((n) => n.id));
  const assumptions = ai.assumptions
    .map((a) => ({ ...a, defaultVal: 50, affectedNodes: a.affectedNodes.filter((id) => ids.has(id)) }))
    .filter((a) => a.affectedNodes.length);
  return { id: 'ai', title: ai.title || question, nodes: kept, assumptions };
}
