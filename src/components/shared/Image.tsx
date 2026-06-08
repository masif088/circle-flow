import { ImageProps } from "@/types/layout";
import { Media } from "reactstrap";

export const Image: React.FC<ImageProps> = (props) => {
  return <Media {...props} alt={props.alt ? props.alt : "image"} loading="lazy" />;
};
