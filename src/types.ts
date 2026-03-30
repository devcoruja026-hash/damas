export type Player = 'red' | 'white';

export interface Piece {
  id: string;
  player: Player;
  isKing: boolean;
}

export type SquareContent = Piece | null;

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  from: Position;
  to: Position;
  captured?: Position;
}

export const BOARD_SIZE = 8;
