import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Cubelet from './Cubelet';
import RotatingFace from './RotatingFace';
import { getFaceIndices } from '../utils/rotationHelpers';

export default function Cube3D({ cubeState, rotating, autoSpin, size }) {
  const cubelets = useMemo(() => {
    const positions = [];
    const mid = Math.floor(size / 2);
    for (let x = -mid; x <= mid; x++) {
      for (let y = -mid; y <= mid; y++) {
        for (let z = -mid; z <= mid; z++) {
          positions.push([x, y, z]);
        }
      }
    }
    return positions;
  }, [size]);

  const rotatingPositions = rotating ? getFaceIndices(rotating.face, size) : [];

  return (
    <div style={{ height: '500px', width: '100%' }}>
      <Canvas camera={{ position: [6, 6, 6], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 7]} intensity={1.5} />
        <OrbitControls autoRotate={autoSpin} autoRotateSpeed={2} enablePan={false} />

        {rotating ? (
          <>
            <RotatingFace
              face={rotating.face}
              clockwise={rotating.clockwise}
              cubelets={rotatingPositions}
              cubeState={cubeState}
              size={size}
            />
            {cubelets.map((pos, idx) =>
              !rotatingPositions.some(rp =>
                rp[0] === pos[0] && rp[1] === pos[1] && rp[2] === pos[2]
              ) ? (
                <Cubelet key={idx} position={pos} cubeState={cubeState} size={size} />
              ) : null
            )}
          </>
        ) : (
          cubelets.map((pos, idx) => (
            <Cubelet key={idx} position={pos} cubeState={cubeState} size={size} />
          ))
        )}
      </Canvas>
    </div>
  );
}
