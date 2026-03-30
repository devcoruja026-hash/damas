import React from 'react';
import { Position, SquareContent } from '../types';
import { Piece } from './Piece';

interface SquareProps {
  row: number;
  col: number;
  content: SquareContent;
  isSelected: boolean;
  isHighlight: boolean;
  isSelectable: boolean;
  onSquareClick: (pos: Position) => void;
  onPieceClick: (pos: Position) => void;
}

export const Square: React.FC<SquareProps> = ({
  row,
  col,
  content,
  isSelected,
  isHighlight,
  isSelectable,
  onSquareClick,
  onPieceClick,
}) => {
  const isDark = (row + col) % 2 !== 0;

  return (
    <div
      onClick={() => onSquareClick({ row, col })}
      className={`
        w-16 h-16 md:w-20 md:h-20 flex items-center justify-center relative
        ${isDark ? 'bg-stone-800' : 'bg-stone-200'}
        ${isHighlight ? 'cursor-pointer' : ''}
      `}
    >
      {isHighlight && (
        <div className="absolute w-4 h-4 rounded-full bg-blue-400/50 z-10" />
      )}
      
      {content && (
        <Piece
          piece={content}
          isSelected={isSelected}
          isSelectable={isSelectable}
          onClick={() => onPieceClick({ row, col })}
        />
      )}
    </div>
  );
};
