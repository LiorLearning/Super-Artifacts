import { CaptionSettings } from '../components/CaptionsControl';

export interface BaseProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
  captionSettings?: CaptionSettings;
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