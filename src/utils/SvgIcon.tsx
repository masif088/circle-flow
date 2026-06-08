import React, { CSSProperties, MouseEventHandler } from "react";

interface SvgIconProps {
  className?: string;
  style?: CSSProperties;
  onClick?: MouseEventHandler<SVGSVGElement>;
  iconId: string;
  id?: string;
}

const SvgIcon: React.FC<SvgIconProps> = ({ className, style, onClick, iconId, id }) => {
  return (
    <svg className={className} style={style} onClick={onClick} id={id}>
      <use href={`/assets/svg/icon-sprite.svg#${iconId}`} />
    </svg>
  );
};

export default SvgIcon;
