import { Player, Piece, SquareContent, Position, Move, BOARD_SIZE } from './types';

export const createInitialBoard = (): SquareContent[][] => {
  const board: SquareContent[][] = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if ((row + col) % 2 !== 0) {
        if (row < 3) {
          board[row][col] = { id: `white-${row}-${col}`, player: 'white', isKing: false };
        } else if (row > 4) {
          board[row][col] = { id: `red-${row}-${col}`, player: 'red', isKing: false };
        }
      }
    }
  }

  return board;
};

export const isValidPosition = (row: number, col: number): boolean => {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
};

export const getValidMoves = (
  board: SquareContent[][],
  pos: Position,
  mustCapture: boolean = false
): Move[] => {
  const piece = board[pos.row][pos.col];
  if (!piece) return [];

  const moves: Move[] = [];
  const captureMoves: Move[] = [];

  const directions = piece.isKing
    ? [[1, 1], [1, -1], [-1, 1], [-1, -1]]
    : piece.player === 'red'
    ? [[-1, 1], [-1, -1]]
    : [[1, 1], [1, -1]];

  for (const [dr, dc] of directions) {
    // Regular move
    const nextR = pos.row + dr;
    const nextC = pos.col + dc;

    if (isValidPosition(nextR, nextC)) {
      if (!board[nextR][nextC]) {
        moves.push({ from: pos, to: { row: nextR, col: nextC } });
      } else if (board[nextR][nextC]?.player !== piece.player) {
        // Potential capture
        const jumpR = nextR + dr;
        const jumpC = nextC + dc;
        if (isValidPosition(jumpR, jumpC) && !board[jumpR][jumpC]) {
          captureMoves.push({
            from: pos,
            to: { row: jumpR, col: jumpC },
            captured: { row: nextR, col: nextC }
          });
        }
      }
    }
  }

  return captureMoves.length > 0 ? captureMoves : (mustCapture ? [] : moves);
};

export const getAllValidMoves = (board: SquareContent[][], player: Player): Move[] => {
  let allMoves: Move[] = [];
  let allCaptures: Move[] = [];

  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const piece = board[r][c];
      if (piece && piece.player === player) {
        const moves = getValidMoves(board, { row: r, col: c });
        moves.forEach(m => {
          if (m.captured) allCaptures.push(m);
          else allMoves.push(m);
        });
      }
    }
  }

  return allCaptures.length > 0 ? allCaptures : allMoves;
};
