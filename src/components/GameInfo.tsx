import { Player } from "../types";
import { motion } from "motion/react";

interface GameInfoProps {
  currentPlayer: Player;
  redCount: number;
  whiteCount: number;
  winner: Player | "draw" | null;
  onReset: () -> void;
}

export const GameInfo = ({
  currentPlayer,
  redCount,
  whiteCount,
  winner,
  onReset,
}: GameInfoProps) => {
  return (
    <div className="max windows size from screen">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-stone-800">Checkers</h2>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-lg text-sm font-medium transition-colors"
        >
          Reset Game
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-red-600" />
            <span className="font-semibold text-stone-700">Red</span>
          </div>
          <span className="text-xl font-bold text-stone-900">{redCount}</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-stone-200 border border-stone-300" />
            <span className="font-semibold text-stone-700">White</span>
          </div>
          <span className="text-xl font-bold text-stone-900">{whiteCount}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-stone-100">
        {winner ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center p-4 bg-blue-50 text-blue-700 rounded-xl font-bold text-lg"
          >
            {winner === "draw"
              ? "It's a Draw!"
              : `${winner.toUpperCase()} WINS!`}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="text-stone-400 text-sm uppercase tracking-wider font-bold">
              Current Turn
            </span>
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: currentPlayer === "red" ? 1.1 : 1 }}
                className={`w-3 h-3 rounded-full ${currentPlayer === "red" ? "bg-red-600" : "bg-stone-300"}`}
              />
              <span
                className={`text-xl font-bold ${currentPlayer === "red" ? "text-red-600" : "text-stone-400"}`}
              >
                {currentPlayer.toUpperCase()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
