import { SidebarTypeTitle } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { addSidebarTypes, setLayoutName } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { useDispatch } from "react-redux";
import { Fragment } from "react/jsx-runtime";
import CommonUL from "./common/CommonUL";

const SidebarType = () => {
  const { sidebarTypes } = useAppSelector((state) => state.themeCustomizer);
  const dispatch = useDispatch();
  const handleSidebarType = (type: string) => {
    dispatch(setLayoutName(type));
    dispatch(addSidebarTypes(type));
  };
  return (
    <Fragment>
      <h6>{SidebarTypeTitle}</h6>
      <ul className="layout-grid sidebar-type">
        <li
          data-attr="normal-sidebar"
          className={sidebarTypes === "horizontal-wrapper" ? "active" : ""}
          onClick={() => handleSidebarType("horizontal-wrapper")}
        >
          <div className="header bg-light">
            <CommonUL />
          </div>
          <div className="body">
            <ul>
              <li className="bg-dark sidebar"></li>
              <li className="bg-light body"></li>
            </ul>
          </div>
        </li>
        <li
          data-attr="compact-sidebar"
          className={sidebarTypes === "compact-wrapper" ? "active" : ""}
          onClick={() => handleSidebarType("compact-wrapper")}
        >
          <div className="header bg-light">
            <CommonUL />
          </div>
          <div className="body">
            <ul>
              <li className="bg-dark sidebar compact"></li>
              <li className="bg-light body"></li>
            </ul>
          </div>
        </li>
      </ul>
    </Fragment>
  );
};
export default SidebarType;
