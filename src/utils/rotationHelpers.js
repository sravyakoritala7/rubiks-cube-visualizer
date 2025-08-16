export function getRotationAxis(face) {
  switch (face) {
    case 'U':
    case 'D':
      return [0, 1, 0]; // Y-axis
    case 'L':
    case 'R':
      return [1, 0, 0]; // X-axis
    case 'F':
    case 'B':
      return [0, 0, 1]; // Z-axis
    default:
      return [0, 0, 0];
  }
}

export function getFaceIndices(face, size = 3) {
  const range = Math.floor(size / 2);
  const positions = [];

  for (let x = -range; x <= range; x++) {
    for (let y = -range; y <= range; y++) {
      for (let z = -range; z <= range; z++) {
        if (
          (face === 'U' && y === range) ||
          (face === 'D' && y === -range) ||
          (face === 'F' && z === range) ||
          (face === 'B' && z === -range) ||
          (face === 'L' && x === -range) ||
          (face === 'R' && x === range)
        ) {
          positions.push([x, y, z]);
        }
      }
    }
  }

  return positions;
}
