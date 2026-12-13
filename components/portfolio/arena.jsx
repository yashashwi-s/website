"use client";

import { useState } from "react";

const map = [
  "...............",
  "..###..#..###..",
  "...#...#.......",
  ".#...#...#..##.",
  ".###.#.#.#.....",
  ".....#.#.###.#.",
  "..##...#.....#.",
  ".......#.##....",
  ".###.#......##.",
  ".....#..##.....",
];
const columns = map[0].length;
const agents = [
  { start: 16, name: "Coral", color: "#ff7656" },
  { start: 43, name: "Mint", color: "#69ebba" },
  { start: 124, name: "Gold", color: "#ffce5b" },
];
const goals = [7, 34, 52, 76, 87, 111, 139, 148];

function shortestPaths(goal) {
  const queue = [goal];
  const next = new Map([[goal, null]]);
  for (const tile of queue) {
    const column = tile % columns;
    const neighbors = [tile - columns, tile + columns];
    if (column > 0) neighbors.push(tile - 1);
    if (column < columns - 1) neighbors.push(tile + 1);
    for (const neighbor of neighbors) {
      if (map[Math.floor(neighbor / columns)]?.[neighbor % columns] !== "." || next.has(neighbor)) continue;
      next.set(neighbor, tile);
      queue.push(neighbor);
    }
  }
  return agents.map(({ start }) => {
    const path = [];
    for (let tile = start; tile != null; tile = next.get(tile)) path.push(tile);
    return path;
  });
}

function position(tile) {
  return [tile % columns * 20 + 10, Math.floor(tile / columns) * 20 + 10];
}

export default function Arena() {
  const [goal, setGoal] = useState(52);
  const paths = shortestPaths(goal);
  const steps = Math.min(...paths.map((path) => path.length - 1));
  const winners = agents.filter((agent, index) => paths[index].length === steps + 1);
  return (
    <div className="ys-arena">
      <div className="ys-grid">
        <svg viewBox="0 0 300 200" fill="currentColor" aria-hidden="true">
          {map.join("").split("").map((tile, index) => {
            const [left, top] = position(index);
            return tile === "#"
              ? <rect key={index} x={left - 9} y={top - 9} width="18" height="18" rx="2" fill="#403663" />
              : <rect key={index} x={left - 1} y={top - 1} width="2" height="2" fill="#71648c" />;
          })}
          {paths.map((path, index) => (
            <polyline key={agents[index].name} points={path.map(position).join(" ")} fill="none"
              stroke={agents[index].color} strokeWidth="2.5" strokeDasharray="4 3" />
          ))}
          {agents.map(({ name, start, color }) => {
            const [left, top] = position(start);
            return (
              <g key={name} transform={`translate(${left - 9} ${top - 9})`}>
                <path fill={color} d="M2 2h5v2h4V2h5v4h2v9h-3v3h-3v-3H6v3H3v-3H0V6h2Z" />
                <path fill="#19142c" d="M4 7h3v4H4ZM11 7h3v4h-3Z" />
              </g>
            );
          })}
        </svg>
        {goals.map((tile, index) => {
          const [left, top] = position(tile);
          return (
            <button type="button" key={tile} aria-label={`Target ${index + 1}`} aria-pressed={tile === goal}
              onClick={() => setGoal(tile)} style={{ left: `${left / 3}%`, top: `${top / 2}%` }}>
              <svg viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                <path d="M4 0h2v2h1v1h1v1h2v2H8v1H7v1H6v2H4V8H3V7H2V6H0V4h2V3h1V2h1Z" />
              </svg>
            </button>
          );
        })}
      </div>
      <div className="ys-result" role="status" style={{ color: winners[0].color }}>
        {winners.map(({ name }) => name).join(" + ")} · {steps} {steps === 1 ? "step" : "steps"}
      </div>
    </div>
  );
}
