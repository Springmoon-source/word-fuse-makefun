// levels.js — the three WORD FUSE circuits. Each circuit is a network of
// letter nodes wired to their neighbours (never a plain grid: columns are
// staggered and jittered), a power source on the left that feeds the entry
// column, and a gold gate letter on the right that is the only wire into
// the core. Every circuit was designed around planted solution words, with
// decoy branches that spell other bank words for players who improvise.

/**
 * Build one circuit from rows of letters. Node ids are "c{col}r{row}";
 * the gate node is id "gate". Edges join 8-neighbour cells, the source
 * feeds every entry-column node, and only the named feeder node wires
 * into the gate, so the final word must end feeder -> gate letter.
 */
function buildCircuit(spec) {
  const nodes = [];
  const byId = new Map();
  const cols = spec.rows[0].length;
  spec.rows.forEach((row, r) => {
    [...row].forEach((letter, c) => {
      const stagger = c % 2 === 1 ? 26 : -14;
      const jitterX = ((c * 37 + r * 17) % 13) - 6;
      const jitterY = ((c * 23 + r * 41) % 11) - 5;
      const node = {
        id: `c${c}r${r}`,
        letter,
        col: c,
        row: r,
        x: spec.x0 + c * spec.dx + jitterX,
        y: spec.y0 + r * spec.dy + stagger + jitterY,
        entry: c === 0,
        gate: false,
      };
      nodes.push(node);
      byId.set(node.id, node);
    });
  });
  const gate = {
    id: 'gate',
    letter: spec.gateLetter,
    col: cols,
    row: spec.gateRow,
    x: spec.x0 + cols * spec.dx + 18,
    y: spec.y0 + spec.gateRow * spec.dy + 6,
    entry: false,
    gate: true,
  };
  nodes.push(gate);
  byId.set(gate.id, gate);

  const edges = [];
  const seen = new Set();
  const addEdge = (a, b, kind) => {
    const key = [a, b].sort().join('|');
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ a, b, kind });
  };
  for (const node of nodes) {
    if (node.gate) continue;
    for (let dc = -1; dc <= 1; dc++) {
      for (let dr = -1; dr <= 1; dr++) {
        if (dc === 0 && dr === 0) continue;
        const other = byId.get(`c${node.col + dc}r${node.row + dr}`);
        if (other) addEdge(node.id, other.id, 'wire');
      }
    }
    if (node.entry) addEdge('source', node.id, 'source');
  }
  addEdge(spec.feeder, 'gate', 'gate');
  addEdge('gate', 'core', 'gate');
  byId.get(spec.feeder).feeder = true;

  const neighbours = new Map(nodes.map((n) => [n.id, []]));
  for (const edge of edges) {
    if (neighbours.has(edge.a) && neighbours.has(edge.b)) {
      neighbours.get(edge.a).push(edge.b);
      neighbours.get(edge.b).push(edge.a);
    }
  }
  return { ...spec, nodes, byId, edges, neighbours, cols };
}

export const SOURCE_POS = { x: 52, y: 262 };
export const CORE_POS = { x: 806, y: 262 };

export const LEVELS = [
  buildCircuit({
    name: 'Circuit 1 · First Spark',
    shortName: 'First Spark',
    // Planted: WIRE -> SPARK -> LIGHT (gate T). Decoys: FUSE, BOIL, COIL.
    rows: ['SPARK', 'WIREA', 'BOLIG', 'FUSEH'],
    gateLetter: 'T',
    gateRow: 2,
    feeder: 'c4r3', // H, so the last word ends ...H-T (LIGHT)
    x0: 145, y0: 92, dx: 105, dy: 112,
    maxMoves: 5,
    par: 3,
    chargeTarget: 115,
    theme: 'amber',
    intro: 'Trace WIRE, SPARK, LIGHT — or find your own way to the gate.',
  }),
  buildCircuit({
    name: 'Circuit 2 · Crosscurrent',
    shortName: 'Crosscurrent',
    // Planted: VOLTAGE -> SPARK -> CURRENT (gate T). Decoys: CHARGE, VOLT.
    rows: ['VOLTAG', 'CHARGE', 'SPARKS', 'CURREN'],
    gateLetter: 'T',
    gateRow: 3,
    feeder: 'c5r3', // N, so the last word ends ...N-T (CURRENT)
    x0: 130, y0: 92, dx: 92, dy: 112,
    maxMoves: 5,
    par: 3,
    chargeTarget: 170,
    theme: 'cyan',
    intro: 'Two long words reach the gate. A third banks the charge.',
  }),
  buildCircuit({
    name: 'Circuit 3 · Blackout',
    shortName: 'Blackout',
    // Planted: MAGNET -> CIRCUIT -> THUNDER (gate R). Decoy: BUZZER.
    rows: ['MAGNETS', 'CIRCUIT', 'THUNDEZ', 'BUZZERS'],
    gateLetter: 'R',
    gateRow: 2,
    feeder: 'c5r2', // E, so the last word ends ...E-R (THUNDER)
    x0: 122, y0: 92, dx: 84, dy: 112,
    maxMoves: 6,
    par: 3,
    chargeTarget: 190,
    theme: 'violet',
    intro: 'The big board. BUZZER alone banks a fortune — if you dare.',
  }),
];
