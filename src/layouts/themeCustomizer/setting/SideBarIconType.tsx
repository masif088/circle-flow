import { SidebarIconTitle } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { addSidebarIconType } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { useDispatch } from "react-redux";
import { Fragment } from "react/jsx-runtime";
import { Badge } from "reactstrap";
import CommonUL from "./common/CommonUL";

const SideBarIconType = () => {
  const { sideBarIconType } = useAppSelector((state) => state.themeCustomizer);
  const dispatch = useDispatch();
  const handleSideBarIconType = (type: string) => dispatch(addSidebarIconType(type));
  return (
    <Fragment>
      <h6>{SidebarIconTitle}</h6>
      <ul className="layout-grid sidebar-setting">
        <li
          data-attr={"stroke-svg"}
          className={`${sideBarIconType === "stroke-icon" ? "active" : ""}`}
          onClick={() => handleSideBarIconType("stroke")}
        >
          <div className="header bg-light">
            <CommonUL />
          </div>
          <div className="body bg-light">
            <Badge color="primary">{"Stroke"}</Badge>
          </div>
        </li>
        <li
          data-attr={"fill-svg"}
          className={`${sideBarIconType === "fill-icon" ? "active" : ""}`}
          onClick={() => handleSideBarIconType("fill")}
        >
          <div className="header bg-light">
            <CommonUL />
          </div>
          <div className="body bg-light">
            <Badge color="primary">{"Fill"}</Badge>
          </div>
        </li>
      </ul>
    </Fragment>
  );
};
export default SideBarIconType;
