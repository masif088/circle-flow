declare module "react-image-zoom" {
  interface ReactImageZoomProps {
    width?: number;
    height?: number;
    zoomWidth?: number;
    zoomHeight?: number;
    img: string;
    offset?: { vertical?: number; horizontal?: number };
    zoomPosition?: "right" | "left" | "top" | "bottom" | "original";
    scale?: number;
    zoomLensStyle?: string;
    zoomStyle?: string;
  }

  export default class ReactImageZoom extends React.Component<
    ReactImageZoomProps
  > {}
}
