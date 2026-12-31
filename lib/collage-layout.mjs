// Layouts for the MacBook collage wallpaper maker. Every function is pure, so the
// small preview and the full-size download always match.

export const macScreens = [
  { id: "neo", name: "MacBook Neo", width: 2408, height: 1506 },
  { id: "air-13", name: "MacBook Air 13″ (M2+)", width: 2560, height: 1664 },
  { id: "air-15", name: "MacBook Air 15″", width: 2880, height: 1864 },
  { id: "older-13", name: "MacBook Air / Pro 13″ (M1, Intel Retina)", width: 2560, height: 1600 },
  { id: "pro-14", name: "MacBook Pro 14″ (Liquid Retina XDR)", width: 3024, height: 1964 },
  { id: "pro-14-proled", name: "MacBook Pro 14″ (PROLED XDR)", width: 3024, height: 1986 },
  { id: "pro-16", name: "MacBook Pro 16″ (Liquid Retina XDR)", width: 3456, height: 2234 },
  { id: "pro-16-proled", name: "MacBook Pro 16″ (PROLED XDR)", width: 3472, height: 2266 },
  { id: "imac-24", name: "iMac 24″", width: 4480, height: 2520 },
  { id: "display-5k", name: "Studio Display / 27″ 5K", width: 5120, height: 2880 },
  { id: "display-4k", name: "4K display", width: 3840, height: 2160 },
];

export const collageStyles = ["uncropped", "grid", "prints"];

// Split `ratios` into `rows` consecutive groups whose summed widths are as even as possible.
export function balancedRows(ratios, rows) {
  const n = ratios.length;
  const sums = [0];
  for (const ratio of ratios) sums.push(sums.at(-1) + ratio);
  const best = Array.from({ length: rows + 1 }, () => Array(n + 1).fill(Infinity));
  const cut = Array.from({ length: rows + 1 }, () => Array(n + 1).fill(0));
  best[0][0] = 0;
  const target = sums[n] / rows;
  for (let row = 1; row <= rows; row += 1) {
    for (let end = row; end <= n - (rows - row); end += 1) {
      for (let start = row - 1; start < end; start += 1) {
        const cost = best[row - 1][start] + (sums[end] - sums[start] - target) ** 2;
        if (cost < best[row][end]) { best[row][end] = cost; cut[row][end] = start; }
      }
    }
  }
  const groups = [];
  for (let row = rows, end = n; row > 0; row -= 1) {
    const start = cut[row][end];
    groups.unshift([start, end]);
    end = start;
  }
  return groups;
}

function justified(ratios, area, gap, rows) {
  const groups = balancedRows(ratios, rows);
  const heights = groups.map(([start, end]) => {
    const total = ratios.slice(start, end).reduce((sum, ratio) => sum + ratio, 0);
    return Math.max(1, area.width - gap * (end - start - 1)) / total;
  });
  return { groups, heights, height: heights.reduce((sum, height) => sum + height, 0) + gap * (rows - 1) };
}

// Whole photos in rows, scaled together until they fit, then centered.
function uncropped(ratios, area, gap) {
  let choice;
  for (let rows = 1; rows <= ratios.length; rows += 1) {
    const layout = justified(ratios, area, gap, rows);
    const free = area.height - gap * (rows - 1);
    if (free <= 0) break;
    const scale = Math.min(1, free / (layout.height - gap * (rows - 1)));
    const covered = layout.heights.reduce((sum, height, row) => {
      const [start, end] = layout.groups[row];
      return sum + ratios.slice(start, end).reduce((total, ratio) => total + ratio, 0) * (height * scale) ** 2;
    }, 0);
    if (!choice || covered > choice.covered) choice = { ...layout, scale, covered, rows };
  }
  const height = choice.heights.reduce((sum, value) => sum + value * choice.scale, 0) + gap * (choice.rows - 1);
  let y = area.y + (area.height - height) / 2;
  return choice.groups.flatMap(([start, end], row) => {
    const rowHeight = choice.heights[row] * choice.scale;
    const widths = ratios.slice(start, end).map(ratio => ratio * rowHeight);
    let x = area.x + (area.width - widths.reduce((sum, width) => sum + width, 0) - gap * (widths.length - 1)) / 2;
    const cells = widths.map((width, index) => {
      const cell = { index: start + index, x, y, width, height: rowHeight, angle: 0 };
      x += width + gap;
      return cell;
    });
    y += rowHeight + gap;
    return cells;
  });
}

// Edge to edge. Photos are trimmed a little so that the rows fill the screen exactly.
function grid(ratios, area, gap) {
  let choice;
  for (let rows = 1; rows <= ratios.length; rows += 1) {
    if (area.height - gap * (rows - 1) <= 0) break;
    const layout = justified(ratios, area, gap, rows);
    const error = Math.abs(Math.log(layout.height / area.height));
    if (!choice || error < choice.error) choice = { ...layout, error, rows };
  }
  const free = area.height - gap * (choice.rows - 1);
  const total = choice.heights.reduce((sum, height) => sum + height, 0);
  let y = area.y;
  return choice.groups.flatMap(([start, end], row) => {
    const height = choice.heights[row] / total * free;
    let x = area.x;
    const cells = ratios.slice(start, end).map((ratio, index) => {
      const width = ratio * choice.heights[row];
      const cell = { index: start + index, x, y, width, height, angle: 0 };
      x += width + gap;
      return cell;
    });
    y += height + gap;
    return cells;
  });
}

function random(seed) {
  let value = seed >>> 0;
  return () => {
    value = value + 0x6D2B79F5 | 0;
    let t = Math.imul(value ^ value >>> 15, 1 | value);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export const printBorder = { side: .055, bottom: .2 };

// Instant prints scattered over a loose grid. The seed keeps a layout stable until it is shuffled.
function prints(ratios, area, gap, seed) {
  const next = random(seed);
  const count = ratios.length;
  const columns = Math.max(1, Math.min(count, Math.round(Math.sqrt(count * area.width / area.height * 1.15))));
  const rows = Math.ceil(count / columns);
  const cellWidth = area.width / columns;
  const cellHeight = area.height / rows;
  const spread = Math.max(.62, 1.02 - gap / Math.min(cellWidth, cellHeight));
  return ratios.map((_, index) => {
    const row = Math.floor(index / columns);
    const inRow = row === rows - 1 ? count - row * columns : columns;
    const offset = (columns - inRow) / 2;
    // A print is the photo plus its white border. Every print has the same shape, like real ones.
    let height = Math.min(cellHeight * spread, cellWidth * spread * 1.16);
    let width = height / 1.16;
    const angle = (next() - .5) * .22;
    let reach = (Math.abs(Math.sin(angle)) * height + Math.abs(Math.cos(angle)) * width) / 2;
    let rise = (Math.abs(Math.sin(angle)) * width + Math.abs(Math.cos(angle)) * height) / 2;
    // A tilted print is taller than an upright one, so shrink it if it would leave the screen.
    const fit = Math.min(1, area.height / (rise * 2), area.width / (reach * 2));
    height *= fit; width *= fit; reach *= fit; rise *= fit;
    const x = area.x + (offset + index % columns + .5 + (next() - .5) * .16) * cellWidth;
    const y = area.y + (row + .5 + (next() - .5) * .1) * cellHeight;
    const keep = (value, start, length, half) => half * 2 >= length ? start + length / 2 : Math.min(start + length - half, Math.max(start + half, value));
    return {
      index, width, height, angle,
      x: keep(x, area.x, area.width, reach) - width / 2,
      y: keep(y, area.y, area.height, rise) - height / 2,
    };
  });
}

// `gap` is a share of the screen height. The menu bar strip always stays clear, and
// `icons` leaves room for files on the right-hand side of the desktop.
export function collageLayout(ratios, screen, { style = "uncropped", gap = .02, icons = false, seed = 1 } = {}) {
  if (!ratios.length) return [];
  const safe = ratios.map(ratio => Number.isFinite(ratio) && ratio > 0 ? Math.min(6, Math.max(1 / 6, ratio)) : 1);
  const space = gap * screen.height;
  const menuBar = screen.height * .04;
  const area = {
    x: space,
    y: menuBar + space / 2,
    width: screen.width - space * 2 - (icons ? screen.width * .1 : 0),
    height: screen.height - menuBar - space * 1.5,
  };
  if (style === "grid") return grid(safe, area, space);
  if (style === "prints") return prints(safe, area, space, seed);
  return uncropped(safe, area, space);
}

// The part of a photo that fills a frame of another shape, centered slightly above the middle.
export function coverCrop(width, height, targetRatio) {
  if (width / height > targetRatio) {
    const crop = height * targetRatio;
    return { sx: (width - crop) / 2, sy: 0, sw: crop, sh: height };
  }
  const crop = width / targetRatio;
  return { sx: 0, sy: (height - crop) * .4, sw: width, sh: crop };
}
