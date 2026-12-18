/* Minimal self-contained zero-CDN QR Code SVG generator (ISO/IEC 18004, Byte mode, ECC-L, Versions 1-8). */
(function (root) {
  'use strict';
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = EXP[i + 255] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 0x11d;
  }
  const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  function rsPoly(ecLen) {
    let p = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(p.length + 1).fill(0);
      for (let j = 0; j < p.length; j++) {
        next[j] ^= p[j];
        next[j + 1] ^= mul(p[j], EXP[i]);
      }
      p = next;
    }
    return p;
  }

  function rsEncode(data, ecLen) {
    const gen = rsPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const factor = res[i];
      if (!factor) continue;
      for (let j = 0; j < gen.length; j++) res[i + j] ^= mul(gen[j], factor);
    }
    return res.slice(data.length);
  }

  // Version table for ECC-L: [totalDataBytes, ecBytesPerBlock, numBlocks, alignCenters]
  const VERSIONS = [
    null,
    [19, 7, 1, []],
    [34, 10, 1, [6, 18]],
    [55, 15, 1, [6, 22]],
    [80, 20, 1, [6, 26]],
    [108, 26, 1, [6, 30]],
    [136, 18, 2, [6, 34]],
    [156, 20, 2, [6, 22, 38]],
    [194, 24, 2, [6, 24, 42]],
  ];

  // Format info for ECC-L (01) + mask 0..7 (pre-computed with BCH(15,5) + XOR 0x5412)
  const FORMAT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];
  // Version info for V7, V8
  const VER_INFO = { 7: 0x07c94, 8: 0x085bc };

  function makeQR(text) {
    const bytes = new TextEncoder().encode(text);
    let ver = 1;
    while (ver < VERSIONS.length && bytes.length + 2 > VERSIONS[ver][0]) ver++;
    if (ver >= VERSIONS.length) throw new Error('QR payload too long');
    const [cap, ecPerBlock, blocks, aligns] = VERSIONS[ver];
    const size = ver * 4 + 17;

    // Bit buffer: mode 0100 (Byte) + 8-bit length + data + terminator + pad bytes
    const bits = [];
    const push = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); };
    push(0b0100, 4);
    push(bytes.length, 8);
    for (const b of bytes) push(b, 8);
    for (let i = 0; i < 4 && bits.length < cap * 8; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0;
      for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
      data.push(v);
    }
    const pads = [0xec, 0x11];
    for (let i = 0; data.length < cap; i++) data.push(pads[i & 1]);

    // Split into blocks & interleave
    const bSize = Math.floor(cap / blocks);
    const dBlocks = [], eBlocks = [];
    for (let b = 0, off = 0; b < blocks; b++, off += bSize) {
      const slice = new Uint8Array(data.slice(off, off + bSize));
      dBlocks.push(slice);
      eBlocks.push(rsEncode(slice, ecPerBlock));
    }
    const stream = [];
    for (let i = 0; i < bSize; i++) for (let b = 0; b < blocks; b++) stream.push(dBlocks[b][i]);
    for (let i = 0; i < ecPerBlock; i++) for (let b = 0; b < blocks; b++) stream.push(eBlocks[b][i]);

    // Build matrix + reserved mask
    const m = Array.from({ length: size }, () => new Int8Array(size));
    const res = Array.from({ length: size }, () => new Uint8Array(size));
    const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < size && c < size) { m[r][c] = v ? 1 : 0; res[r][c] = 1; } };

    function finder(r0, c0) {
      for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inside && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        set(r0 + r, c0 + c, dark);
      }
    }
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);

    // Alignment patterns
    for (const r of aligns) for (const c of aligns) {
      if (res[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
        set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }
    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (!res[6][i]) set(6, i, (i & 1) === 0);
      if (!res[i][6]) set(i, 6, (i & 1) === 0);
    }
    // Dark module + reserve format areas
    set(size - 8, 8, 1);
    for (let i = 0; i < 9; i++) {
      if (!res[8][i]) res[8][i] = 1;
      if (!res[i][8]) res[i][8] = 1;
    }
    for (let i = 0; i < 8; i++) {
      res[8][size - 1 - i] = 1;
      res[size - 1 - i][8] = 1;
    }
    if (VER_INFO[ver]) {
      const vi = VER_INFO[ver];
      for (let i = 0; i < 18; i++) {
        const bit = (vi >> i) & 1;
        set(Math.floor(i / 3), size - 11 + (i % 3), bit);
        set(size - 11 + (i % 3), Math.floor(i / 3), bit);
      }
    }

    // Place data bits (mask 0: (r + c) % 2 === 0)
    const mask = 0;
    let bi = 0;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      const up = ((size - 1 - col) >> 1) % 2 === 0;
      for (let step = 0; step < size; step++) {
        const r = up ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (res[r][c]) continue;
          const byteIdx = bi >> 3;
          const bit = byteIdx < stream.length ? (stream[byteIdx] >> (7 - (bi & 7))) & 1 : 0;
          bi++;
          m[r][c] = bit ^ (((r + c) % 2 === 0) ? 1 : 0);
        }
      }
    }

    // Write format bits for mask 0
    const fmt = FORMAT_L[mask];
    const fbit = (i) => (fmt >> i) & 1;
    const coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    const coords2 = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],[8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
    for (let i = 0; i < 15; i++) {
      const bit = fbit(14 - i);
      m[coords1[i][0]][coords1[i][1]] = bit;
      m[coords2[i][0]][coords2[i][1]] = bit;
    }

    const q = 4, total = size + q * 2;
    let d = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (m[r][c]) d += `M${c + q},${r + q}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
  }

  root.makeQRSvg = makeQR;
})(window);
