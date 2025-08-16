// Standard Rubik’s Cube face colors: U, D, F, B, L, R
export const COLORS = ['white', 'yellow', 'blue', 'green', 'red', 'orange'];

// Returns a solved cube (6 faces x 9 stickers each)
export function getInitialCube() {
  return Array.from({ length: 6 }, (_, face) =>
    Array(9).fill(COLORS[face])
  );
}

// Deep clone of a cube state (2D array)
function copyCube(cube) {
  return cube.map(face => [...face]);
}

// Rotate one face 3x3 clockwise
function rotateFaceClockwise(face) {
  return [
    face[6], face[3], face[0],
    face[7], face[4], face[1],
    face[8], face[5], face[2]
  ];
}

// Apply a move to a cube state and return a new state
export function applyMove(cube, move) {
  const newCube = copyCube(cube);

  switch (move) {
    case 'U': {
      // Rotate the Up face (index 0)
      newCube[0] = rotateFaceClockwise(newCube[0]);

      // Face indices: F=2, R=5, B=3, L=4
      const [F, R, B, L] = [2, 5, 3, 4];

      // Save F top row
      const temp = newCube[F].slice(0, 3);

      // F <- R
      for (let i = 0; i < 3; i++) newCube[F][i] = newCube[R][i];

      // R <- B
      for (let i = 0; i < 3; i++) newCube[R][i] = newCube[B][i];

      // B <- L
      for (let i = 0; i < 3; i++) newCube[B][i] = newCube[L][i];

      // L <- temp (original F)
      for (let i = 0; i < 3; i++) newCube[L][i] = temp[i];
      break;
    }

    default:
      console.warn("Move not implemented yet:", move);
  }

  return newCube;
}

// Generate a random scramble (limited to U moves for now)
export function getScrambleMoves(length = 10) {
  const moves = ['U']; // Add 'R', 'F', etc. later
  const sequence = [];

  for (let i = 0; i < length; i++) {
    const randIndex = Math.floor(Math.random() * moves.length);
    sequence.push(moves[randIndex]);
  }

  return sequence;
}
