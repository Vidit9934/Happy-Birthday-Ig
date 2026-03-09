import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SIZE = 3;
const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, 0];

// Get valid neighbors of empty tile
function getNeighbors(idx) {
  const row = Math.floor(idx / SIZE);
  const col = idx % SIZE;
  const n = [];
  if (row > 0) n.push(idx - SIZE);
  if (row < SIZE - 1) n.push(idx + SIZE);
  if (col > 0) n.push(idx - 1);
  if (col < SIZE - 1) n.push(idx + 1);
  return n;
}

// SUPER EASY: only 3 moves from solved — anyone can do it!
function createPuzzle() {
  const tiles = [...SOLVED];
  let emptyIndex = 8;
  let lastEmpty = -1;

  for (let i = 0; i < 3; i++) {
    const neighbors = getNeighbors(emptyIndex).filter(n => n !== lastEmpty);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [tiles[emptyIndex], tiles[pick]] = [tiles[pick], tiles[emptyIndex]];
    lastEmpty = emptyIndex;
    emptyIndex = pick;
  }
  return tiles;
}

function isSolved(tiles) {
  return tiles.every((t, i) => t === SOLVED[i]);
}

const LABELS = ['💎', '💍', '✨', '👑', '🌟', '💫', '🔮', '💠'];

export default function PuzzleGame({ onComplete }) {
  const [tiles, setTiles] = useState(createPuzzle);
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);
  const [showSkip, setShowSkip] = useState(false);

  // Show skip button after 15 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isSolved(tiles) && moves > 0 && !solved) {
      setSolved(true);
      setTimeout(() => onComplete(), 600);
    }
  }, [tiles, moves]);

  const handleClick = (index) => {
    if (solved) return;
    const empty = tiles.indexOf(0);
    const row = Math.floor(index / SIZE);
    const col = index % SIZE;
    const emptyRow = Math.floor(empty / SIZE);
    const emptyCol = empty % SIZE;

    if (
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow)
    ) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[empty]] = [newTiles[empty], newTiles[index]];
      setTiles(newTiles);
      setMoves(m => m + 1);
    }
  };

  return (
    <div className="w-full max-w-xs">
      <div className="grid grid-cols-3 gap-2 bg-gradient-to-br from-yellow-100 to-amber-100 p-4 rounded-2xl border-2 border-yellow-300 shadow-lg">
        {tiles.map((tile, index) => {
          const isCorrect = tile !== 0 && tile === SOLVED[index];
          return (
            <motion.button
              key={index}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleClick(index)}
              className={`aspect-square rounded-xl text-2xl font-bold flex items-center justify-center transition-all ${
                tile === 0
                  ? 'bg-yellow-50/50 border-2 border-dashed border-yellow-300'
                  : isCorrect
                    ? 'bg-gradient-to-br from-green-300 to-emerald-400 text-white shadow-md border border-green-500 cursor-pointer'
                    : 'bg-gradient-to-br from-amber-300 to-yellow-400 text-white shadow-md border border-yellow-500 cursor-pointer hover:from-amber-400 hover:to-yellow-500'
              }`}
            >
              {tile !== 0 && (
                <span>{LABELS[tile - 1]}</span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Number guide below the grid */}
      <div className="grid grid-cols-3 gap-2 mt-2 px-4 opacity-50">
        {SOLVED.map((t, i) => (
          <div key={i} className="text-center text-xs dancing-text text-purple-500">
            {t === 0 ? '⬜' : `${t}${LABELS[t - 1]}`}
          </div>
        ))}
      </div>

      <p className="text-center dancing-text text-purple-600 mt-3">
        {solved ? '✨ Solved!' : `Moves: ${moves}`}
      </p>
      <p className="text-center text-sm text-purple-400 mt-1 dancing-text">
        Tap a tile next to the empty space to slide it!
      </p>
      <p className="text-center text-xs text-green-500 mt-1 dancing-text">
        💚 Green = correct position
      </p>

      {/* Skip button appears after 15 seconds */}
      {showSkip && !solved && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center"
        >
          <button
            onClick={() => onComplete()}
            className="px-6 py-2 rounded-full bg-purple-100 text-purple-600 dancing-text text-sm border border-purple-300 hover:bg-purple-200 transition"
          >
            ✨ Skip Puzzle
          </button>
        </motion.div>
      )}
    </div>
  );
}
