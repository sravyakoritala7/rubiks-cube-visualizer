import React, { forwardRef } from 'react';
import * as THREE from 'three';

const FACE_INDEX = { U: 0, D: 1, F: 2, B: 3, L: 4, R: 5 };

const COLOR_MAP = {
  white: '#ffffff',
  yellow: '#fff700',
  green: '#00ff5e',
  blue: '#007bff',
  orange: '#ff8c00',
  red: '#ff1a1a',
};

function getStickers(position, cubeState, size) {
  if (!Array.isArray(position)) return [];

  const [x, y, z] = position;
  const stickers = [];
  const center = Math.floor(size / 2);
  const getIndex = (i, j) => i + j * size;

  if (y === center) {
    const idx = getIndex(x + center, size - 1 - (z + center));
    stickers.push({ normal: [0, 1, 0], color: COLOR_MAP[cubeState[0][idx]] });
  }
  if (y === -center) {
    const idx = getIndex(x + center, z + center);
    stickers.push({ normal: [0, -1, 0], color: COLOR_MAP[cubeState[1][idx]] });
  }
  if (z === center) {
    const idx = getIndex(x + center, center - y);
    stickers.push({ normal: [0, 0, 1], color: COLOR_MAP[cubeState[2][idx]] });
  }
  if (z === -center) {
    const idx = getIndex(size - 1 - (x + center), center - y);
    stickers.push({ normal: [0, 0, -1], color: COLOR_MAP[cubeState[3][idx]] });
  }
  if (x === -center) {
    const idx = getIndex(z + center, center - y);
    stickers.push({ normal: [-1, 0, 0], color: COLOR_MAP[cubeState[4][idx]] });
  }
  if (x === center) {
    const idx = getIndex(size - 1 - (z + center), center - y);
    stickers.push({ normal: [1, 0, 0], color: COLOR_MAP[cubeState[5][idx]] });
  }

  return stickers;
}

const Cubelet = forwardRef(({ position, cubeState, scale = 1, size = 3 }, ref) => {
  const [x, y, z] = position;
  const stickers = getStickers(position, cubeState, size);
  const spacing = 0.98;

  return (
    <group ref={ref} position={[x * spacing, y * spacing, z * spacing]}>
      <mesh>
        <boxGeometry args={[0.95 * scale, 0.95 * scale, 0.95 * scale]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {stickers.map(({ normal, color }, i) => {
        const [nx, ny, nz] = normal;
        const offset = 0.48 * scale;

        const rotation = new THREE.Euler();
        if (nx !== 0) {
          rotation.y = Math.PI / 2;
          if (nx === -1) rotation.y *= -1;
        } else if (ny !== 0) {
          rotation.x = Math.PI / 2;
          if (ny === 1) rotation.x *= -1;
        }

        return (
          <mesh key={i} position={[nx * offset, ny * offset, nz * offset]} rotation={rotation}>
            <planeGeometry args={[0.8 * scale, 0.8 * scale]} />
            <meshStandardMaterial
              color={color}
              emissive={new THREE.Color(color)}
              emissiveIntensity={0.3}
              metalness={0.4}
              roughness={0.2}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
});

export default Cubelet;
