const faceColors = ['white', 'yellow', 'green', 'blue', 'orange', 'red'];
const faceNames = ['U', 'D', 'F', 'B', 'L', 'R'];

export function getInitialCube(size = 3) {
  return faceColors.map(color => Array(size * size).fill(color));
}

function rotateFace(face, size, clockwise = true) {
  const newFace = Array(size * size).fill(null);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const srcIdx = row * size + col;
      const dstIdx = clockwise
        ? col * size + (size - row - 1)
        : (size - col - 1) * size + row;
      newFace[dstIdx] = face[srcIdx];
    }
  }
  return newFace;
}

// Get column as array
function getCol(face, col, size) {
  const res = [];
  for (let i = 0; i < size; i++) res.push(face[i * size + col]);
  return res;
}

// Set column
function setCol(face, col, values, size) {
  for (let i = 0; i < size; i++) face[i * size + col] = values[i];
}

// Get row
function getRow(face, row, size) {
  return face.slice(row * size, (row + 1) * size);
}

// Set row
function setRow(face, row, values, size) {
  for (let i = 0; i < size; i++) face[row * size + i] = values[i];
}

// Rotates side strips (works for any layer depth)
function rotateSideLayers(cube, face, clockwise, size, depth = 0) {
  const copy = cube.map(face => [...face]);

  const order = {
    U: [['B', 'row', depth], ['R', 'row', depth], ['F', 'row', depth], ['L', 'row', depth]],
    D: [['F', 'row', size - 1 - depth], ['R', 'row', size - 1 - depth], ['B', 'row', size - 1 - depth], ['L', 'row', size - 1 - depth]],
    F: [['U', 'row', size - 1 - depth], ['R', 'col', depth], ['D', 'row', depth], ['L', 'col', size - 1 - depth]],
    B: [['U', 'row', depth], ['L', 'col', depth], ['D', 'row', size - 1 - depth], ['R', 'col', size - 1 - depth]],
    L: [['U', 'col', depth], ['F', 'col', depth], ['D', 'col', depth], ['B', 'col', size - 1 - depth]],
    R: [['U', 'col', size - 1 - depth], ['B', 'col', depth], ['D', 'col', size - 1 - depth], ['F', 'col', size - 1 - depth]],
  };

  const sequence = order[face];
  const strips = sequence.map(([f, mode, idx]) => {
    const fIdx = faceNames.indexOf(f);
    const faceArr = copy[fIdx];
    return mode === 'row' ? getRow(faceArr, idx, size) : getCol(faceArr, idx, size);
  });

  const rotated = clockwise
    ? [strips[3], strips[0], strips[1], strips[2]]
    : [strips[1], strips[2], strips[3], strips[0]];

  sequence.forEach(([f, mode, idx], i) => {
    const fIdx = faceNames.indexOf(f);
    const faceArr = copy[fIdx];
    if (mode === 'row') setRow(faceArr, idx, rotated[i], size);
    else setCol(faceArr, idx, rotated[i], size);
  });

  return copy;
}

// ✅ Main move apply
export function applyMove(cube, move, size = 3) {
  const face = move.replace("'", '');
  const clockwise = !move.includes("'");

  const updated = cube.map(faceArr => [...faceArr]);

  const layerDepths = size === 3 ? [0] : [0, 1, 2]; // For 5x5, rotate outer + middle layers

  layerDepths.forEach((depth) => {
    if (depth === 0) {
      const idx = faceNames.indexOf(face);
      updated[idx] = rotateFace(updated[idx], size, clockwise);
    }
    const result = rotateSideLayers(updated, face, clockwise, size, depth);
    for (let i = 0; i < 6; i++) updated[i] = result[i];
  });

  return updated;
}

// ✅ Random moves for shuffle
export function getRandomMoves(count = 30) {
  const baseMoves = ['U', 'D', 'L', 'R', 'F', 'B'];
  const allMoves = [...baseMoves, ...baseMoves.map(m => m + "'")];
  const moves = [];
  let last = '';
  for (let i = 0; i < count; i++) {
    let move;
    do {
      move = allMoves[Math.floor(Math.random() * allMoves.length)];
    } while (move[0] === last[0]);
    moves.push(move);
    last = move;
  }
  return moves;
}

// ✅ Solve moves
export function getInverseMoves(moves) {
  return [...moves].reverse().map(m =>
    m.endsWith("'") ? m[0] : m + "'"
  );
}
