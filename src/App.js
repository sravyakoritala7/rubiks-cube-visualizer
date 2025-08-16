import React, { useState, useRef, useEffect } from 'react';
import Cube3D from './components/Cube3D';
import {
  getInitialCube,
  applyMove,
  getRandomMoves,
  getInverseMoves,
} from './utils/cubeLogic';
import './App.css';

export default function App() {
  const [size, setSize] = useState(3);
  const [cubeState, setCubeState] = useState(getInitialCube(size));
  const [moveHistory, setMoveHistory] = useState([]);
  const [isScrambled, setIsScrambled] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [rotating, setRotating] = useState(null);
  const [showMoves, setShowMoves] = useState(false);
  const [currentMove, setCurrentMove] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [solveDuration, setSolveDuration] = useState(null);
  const [autoSpin, setAutoSpin] = useState(false);

  const moveQueueRef = useRef([]);
  const callbackRef = useRef(null);

  useEffect(() => {
    setCubeState(getInitialCube(size));
    setMoveHistory([]);
    setIsScrambled(false);
    setRotating(null);
    setShowMoves(false);
    setCurrentMove(null);
    setStartTime(null);
    setSolveDuration(null);
  }, [size]);

  const handleKeyDown = (e) => {
    if (isAnimating) return;
    const keyMap = {
      u: 'U', d: 'D', l: 'L', r: 'R', f: 'F', b: 'B',
      U: "U'", D: "D'", L: "L'", R: "R'", F: "F'", B: "B'"
    };
    const move = keyMap[e.key];
    if (move) playMoves([move]);
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const playMoves = (moves, callback) => {
    if (!moves?.length || isAnimating) return;
    setIsAnimating(true);
    moveQueueRef.current = [...moves];
    callbackRef.current = callback;
    runNextMove();
  };

  const runNextMove = () => {
    const move = moveQueueRef.current.shift();
    if (!move) {
      setIsAnimating(false);
      setRotating(null);
      setCurrentMove(null);
      callbackRef.current?.();
      return;
    }

    const face = move.replace("'", '');
    const clockwise = !move.includes("'");
    setCurrentMove(move);
    setRotating({ face, clockwise });

    setTimeout(() => {
      setCubeState(prev => applyMove(prev, move, size));
      setRotating(null);
      setTimeout(runNextMove, 20);
    }, 250);
  };

  const scramble = () => {
    if (isScrambled || isAnimating) {
      alert("Already shuffled! Please solve first.");
      return;
    }

    const moves = getRandomMoves(40);
    setStartTime(Date.now());
    setSolveDuration(null);
    setMoveHistory(moves);
    setIsScrambled(true);
    playMoves(moves);
  };

  const solve = () => {
    if (!isScrambled || isAnimating) {
      alert("Already solved!");
      return;
    }

    const inverseMoves = getInverseMoves(moveHistory);
    playMoves(inverseMoves, () => {
      setIsScrambled(false);
      setMoveHistory([]);
      setShowMoves(false);
      if (startTime) {
        const timeTaken = Math.round((Date.now() - startTime) / 1000);
        setSolveDuration(timeTaken);
      }
      setAutoSpin(true);
      setTimeout(() => setAutoSpin(false), 3000);
    });
  };

  return (
    <div id="root">
      <h1>Rubik's Cube</h1>

      <div className="mode-toggle">
        <button onClick={() => setSize(3)} disabled={size === 3}>3x3 Cube</button>
        <button onClick={() => setSize(5)} disabled={size === 5}>5x5 Cube</button>
      </div>

      <div className="main-layout">
        <div className="status-box">
          {currentMove && <p><strong>Now Rotating:</strong> {currentMove}</p>}
          {solveDuration !== null && (
            <p><strong>Time to Solve:</strong> {solveDuration} sec</p>
          )}
        </div>

        <div className="cube-container">
          <Cube3D cubeState={cubeState} rotating={rotating} autoSpin={autoSpin} size={size} />
        </div>

        {showMoves && (
          <div className="moves-box">
            <h3>Shuffled Moves:</h3>
            <p>{moveHistory.join(' ')}</p>
          </div>
        )}
      </div>

      <div className="button-container">
        <button onClick={scramble} disabled={isAnimating}>Shuffle</button>
        <button onClick={solve} disabled={isAnimating}>Solve</button>
        {!showMoves && moveHistory.length > 0 && (
          <button onClick={() => setShowMoves(true)} disabled={isAnimating}>Show Moves</button>
        )}
        {showMoves && (
          <button onClick={() => setShowMoves(false)} disabled={isAnimating}>Hide Moves</button>
        )}
      </div>
    </div>
  );
}
