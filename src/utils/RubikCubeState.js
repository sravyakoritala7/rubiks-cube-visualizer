// utils/RubikCubeState.js
export function createInitialCubelets() {
  const cubelets = [];
  const positions = [-1, 0, 1];

  for (let x of positions) {
    for (let y of positions) {
      for (let z of positions) {
        cubelets.push({
          id: `${x},${y},${z}`,
          position: [x, y, z],
          rotation: [0, 0, 0], // for future use
        });
      }
    }
  }

  return cubelets;
}
