export interface BaseProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export interface TilePosition {
  row: number;
  col: number;
}

export interface DragItem {
  type: string;
  tileType: string;
  id: string;
}