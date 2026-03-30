import { motion } from 'motion/react';
import { Crown } from 'lucide-react';
import { Piece as PieceType } from '../types';

interface PieceProps {
  piece: PieceType;
  isSelected: boolean;
  isSelectable: boolean;
  onClick: () => void;
}

export const Piece = ({ piece, isSelected, isSelectable, onClick }: PieceProps) => {
  return (
    <motion.div
      layoutId={piece.id}
      onClick={(e) => {
        e.stopPropagation();
        if (isSelectable) onClick();
      }}
      initial={{ scale: 0 }}
      animate={{ 
        scale: 1,
        boxShadow: isSelected ? '0 0 0 4px rgba(59, 130, 246, 0.5)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      }}
      whileHover={isSelectable ? { scale: 1.1 } : {}}
      className={`
        w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center cursor-pointer
        ${piece.player === 'red' ? 'bg-red-600' : 'bg-slate-100'}
        ${piece.player === 'red' ? 'border-4 border-red-800' : 'border-4 border-slate-300'}
        ${!isSelectable && 'cursor-default opacity-90'}
      `}
    >
      <div className={`
        w-8 h-8 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center
        ${piece.player === 'red' ? 'border-red-700' : 'border-slate-200'}
      `}>
        {piece.isKing && (
          <Crown className={piece.player === 'red' ? 'text-red-200' : 'text-slate-400'} size={24} />
        )}
      </div>
    </motion.div>
  );
};
