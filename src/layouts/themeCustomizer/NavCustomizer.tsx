import { NavCustomizerProps } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";

export const NavCustomizer: React.FC<NavCustomizerProps> = ({ toggle, selected }) => {
  return (
    <ul>
      <li id="grip-click">
        <a className={`${selected === "layouts-type" ? "active" : ""} grip-click icon-btn btn-primary`} onClick={() => toggle("layout-type")}>
          <SvgIcon iconId="grid-icon" className="stroke-icon" />
        </a>
        <span>Layouts</span>
      </li>
      <li id="cog-click">
        <a className={`${selected === "settings-type" ? "active" : ""} cog-click icon-btn btn-primary`} onClick={() => toggle("settings-type")}>
          <i className="fa fa-gear fa-spin"></i>
        </a>
        <span>Settings</span>
      </li>
    </ul>
  );
};
