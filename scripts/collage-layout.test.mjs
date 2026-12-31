import assert from "node:assert/strict";
import test from "node:test";
import { balancedRows, collageLayout, collageStyles, coverCrop, macScreens } from "../lib/collage-layout.mjs";

const shapes = [1.5, .75, 1, 1.78, .56, 2.4, .8, 1.33, 1.5, .67, 3, 1, 1.2, .9, 1.6, .5, 1.1, 2, .7, 1.4];
const corners = ({ x, y, width, height, angle }) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [
  x + width / 2 + a * width / 2 * Math.cos(angle) - b * height / 2 * Math.sin(angle),
  y + height / 2 + a * width / 2 * Math.sin(angle) + b * height / 2 * Math.cos(angle),
]);

test("every photo is placed once, on screen and below the menu bar", () => {
  for (const screen of macScreens) for (const style of collageStyles) for (const icons of [false, true]) for (const gap of [0, .02, .05]) for (let count = 1; count <= shapes.length; count += 1) {
    const cells = collageLayout(shapes.slice(0, count), screen, { style, icons, gap });
    const name = `${screen.id} ${style} ${count} icons=${icons} gap=${gap}`;
    assert.deepEqual(cells.map(cell => cell.index).sort((a, b) => a - b), Array.from({ length: count }, (_, index) => index), name);
    const right = screen.width * (icons ? .9 : 1);
    for (const cell of cells) for (const [x, y] of corners(cell)) {
      assert.ok(x >= -1 && x <= right + 1 && y >= screen.height * .04 - 1 && y <= screen.height + 1, `${name}: (${x}, ${y})`);
    }
  }
});

test("the uncropped layout keeps each photo's shape and never overlaps", () => {
  for (const screen of macScreens) for (let count = 1; count <= shapes.length; count += 1) {
    const cells = collageLayout(shapes.slice(0, count), screen, { style: "uncropped" });
    for (const cell of cells) assert.ok(Math.abs(cell.width / cell.height - shapes[cell.index]) < 1e-6);
    for (const a of cells) for (const b of cells) if (a.index < b.index) {
      assert.ok(a.x + a.width <= b.x + 1e-6 || b.x + b.width <= a.x + 1e-6 || a.y + a.height <= b.y + 1e-6 || b.y + b.height <= a.y + 1e-6);
    }
  }
});

test("the grid fills its whole area", () => {
  const screen = macScreens[0];
  for (let count = 1; count <= shapes.length; count += 1) {
    const cells = collageLayout(shapes.slice(0, count), screen, { style: "grid", gap: .02 });
    const space = screen.height * .02;
    assert.ok(Math.abs(Math.min(...cells.map(cell => cell.x)) - space) < 1e-6);
    assert.ok(Math.abs(Math.max(...cells.map(cell => cell.x + cell.width)) - (screen.width - space)) < 1e-3);
    assert.ok(Math.abs(Math.max(...cells.map(cell => cell.y + cell.height)) - (screen.height - space)) < 1e-3);
  }
});

test("prints are stable for a seed and change when shuffled", () => {
  const layout = seed => collageLayout(shapes, macScreens[4], { style: "prints", seed });
  assert.deepEqual(layout(7), layout(7));
  assert.notDeepEqual(layout(7), layout(8));
});

test("odd input is handled", () => {
  assert.deepEqual(collageLayout([], macScreens[0]), []);
  assert.equal(collageLayout([NaN, 0, Infinity], macScreens[0]).length, 3);
  assert.deepEqual(balancedRows([1, 1, 1, 1], 2), [[0, 2], [2, 4]]);
  assert.deepEqual(coverCrop(200, 100, 1), { sx: 50, sy: 0, sw: 100, sh: 100 });
  assert.deepEqual(coverCrop(100, 200, 1), { sx: 0, sy: 40, sw: 100, sh: 100 });
});
