/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { SquareContent, Player, Position, Move, BOARD_SIZE } from './types';
import { createInitialBoard, getValidMoves, getAllValidMoves } from './gameLogic';
import { Square } from './components/Square';
import { GameInfo } from './components/GameInfo';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [board, setBoard] = useState<SquareContent[][]>(createInitialBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>('red');
  const [selectedPos, setSelectedPos] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Move[]>([]);
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);
  const [mustContinueCapture, setMustContinueCapture] = useState<Position | null>(null);

  const redCount = board.flat().filter(p => p?.player === 'red').length;
  const whiteCount = board.flat().filter(p => p?.player === 'white').length;

  const checkWinner = useCallback((currentBoard: SquareContent[][], player: Player) => {
    const opponent = player === 'red' ? 'white' : 'red';
    const opponentMoves = getAllValidMoves(currentBoard, opponent);
    
    if (opponentMoves.length === 0) {
      setWinner(player);
    }
  }, []);

  const handlePieceClick = (pos: Position) => {
    if (winner) return;
    
    const piece = board[pos.row][pos.col];
    if (!piece || piece.player !== currentPlayer) return;
    
    // If a multi-capture is in progress, only that piece can be selected
    if (mustContinueCapture && (pos.row !== mustContinueCapture.row || pos.col !== mustContinueCapture.col)) {
      return;
    }

    // Check if any piece MUST capture
    const allMoves = getAllValidMoves(board, currentPlayer);
    const hasCapture = allMoves.some(m => m.captured);
    
    const moves = getValidMoves(board, pos, hasCapture);
    
    setSelectedPos(pos);
    setValidMoves(moves);
  };

  const handleSquareClick = (pos: Position) => {
    if (winner) return;

    const move = validMoves.find(m => m.to.row === pos.row && m.to.col === pos.col);
    if (!move || !selectedPos) return;

    const newBoard = board.map(row => [...row]);
    const piece = newBoard[selectedPos.row][selectedPos.col]!;
    
    // Move piece
    newBoard[pos.row][pos.col] = piece;
    newBoard[selectedPos.row][selectedPos.col] = null;

    // Promotion
    if (piece.player === 'red' && pos.row === 0) piece.isKing = true;
    if (piece.player === 'white' && pos.row === BOARD_SIZE - 1) piece.isKing = true;

    // Capture
    if (move.captured) {
      newBoard[move.captured.row][move.captured.col] = null;
      
      // Check for multi-capture
      const nextCaptures = getValidMoves(newBoard, pos, true).filter(m => m.captured);
      if (nextCaptures.length > 0) {
        setBoard(newBoard);
        setSelectedPos(pos);
        setValidMoves(nextCaptures);
        setMustContinueCapture(pos);
        return;
      }
    }

    setBoard(newBoard);
    setSelectedPos(null);
    setValidMoves([]);
    setMustContinueCapture(null);
    
    const nextPlayer = currentPlayer === 'red' ? 'white' : 'red';
    setCurrentPlayer(nextPlayer);
    checkWinner(newBoard, currentPlayer);
  };

  const resetGame = () => {
    setBoard(createInitialBoard());
    setCurrentPlayer('red');
    setSelectedPos(null);
    setValidMoves([]);
    setWinner(null);
    setMustContinueCapture(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-12 items-start justify-center max-w-7xl w-full"
      >
        {/* Game Board Container */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-stone-200 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition duration-1000"></div>
          <div className="relative bg-stone-900 p-4 rounded-xl shadow-2xl border-8 border-stone-800">
            <div className="grid grid-cols-8 border-2 border-stone-700">
              {board.map((row, rIdx) => 
                row.map((content, cIdx) => (
                  <Square
                    key={`${rIdx}-${cIdx}`}
                    row={rIdx}
                    col={cIdx}
                    content={content}
                    isSelected={selectedPos?.row === rIdx && selectedPos?.col === cIdx}
                    isHighlight={validMoves.some(m => m.to.row === rIdx && m.to.col === cIdx)}
                    isSelectable={!winner && content?.player === currentPlayer && (!mustContinueCapture || (mustContinueCapture.row === rIdx && mustContinueCapture.col === cIdx))}
                    onSquareClick={handleSquareClick}
                    onPieceClick={handlePieceClick}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-8 w-full lg:w-auto">
          <GameInfo
            currentPlayer={currentPlayer}
            redCount={redCount}
            whiteCount={whiteCount}
            winner={winner}
            onReset={resetGame}
          />
          
          <div className="p-6 bg-white rounded-2xl shadow-lg border border-stone-100">
            <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Rules</h3>
            <ul className="text-sm text-stone-600 space-y-2">
              <li className="flex gap-2">
                <span className="text-blue-500 font-bold">•</span>
                Captures are mandatory if available.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-500 font-bold">•</span>
                Kings can move backwards.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-500 font-bold">•</span>
                Multi-captures are allowed.
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="mt-12 text-stone-400 text-sm font-medium">
        Checkers Master &copy; 2026
      </footer>
    </div>
  );
}

