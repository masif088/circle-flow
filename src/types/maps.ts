import { WorldPositions } from "./commonType";

//Maps
export interface StyleItem {
  height: string;
}

export interface WorldMapItems {
  center: WorldPositions;
  zoom: number;
  maxZoom?: number;
  minZoom?: number;
  attributionControl?: boolean;
  zoomControl?: boolean;
  doubleClickZoom?: boolean;
  scrollWheelZoom?: boolean;
  dragging?: boolean;
  easeLinearity?: number;
}
