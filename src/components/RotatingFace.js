import React, { useEffect } from 'react';
import { animated, useSpring } from '@react-spring/three';
import Cubelet from './Cubelet';
import { getRotationAxis } from '../utils/rotationHelpers';

const degToRad = (deg) => (deg * Math.PI) / 180;

export default function RotatingFace({ face, clockwise, onComplete, cubelets, cubeState, size }) {
  const [axisX, axisY, axisZ] = getRotationAxis(face);
  const angle = clockwise ? 90 : -90;

  const [{ rotation }, api] = useSpring(() => ({
    rotation: [0, 0, 0],
    config: { mass: 1, tension: 400, friction: 18 },
    onRest: () => onComplete?.(),
  }));

  useEffect(() => {
    api.start({
      rotation: [
        axisX * degToRad(angle),
        axisY * degToRad(angle),
        axisZ * degToRad(angle),
      ],
    });
  }, [face, clockwise]);

  return (
    <animated.group rotation={rotation}>
      {cubelets.map((position, index) => (
        <Cubelet key={index} position={position} cubeState={cubeState} size={size} />
      ))}
    </animated.group>
  );
}
