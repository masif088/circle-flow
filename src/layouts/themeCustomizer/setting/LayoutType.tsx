import { LayoutTypeTitle } from "@/constants";
import { LayoutTypeList } from "@/data/layout/ThemeCustomizer";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setLayoutType } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { Fragment } from "react/jsx-runtime";
import { Badge } from "reactstrap";
import CommonUL from "./common/CommonUL";

const LayoutType = () => {
  const { layoutType } = useAppSelector((state) => state.themeCustomizer);
  const dispatch = useAppDispatch();

  return (
    <Fragment>
      <h6>{LayoutTypeTitle}</h6>
      <ul className="main-layout layout-grid flex-row simple-list d-flex">
        {LayoutTypeList.map(({ type, label }) => (
          <li
            key={type}
            data-attr={type}
            className={`${layoutType === type ? "active" : ""} ${type === "box-layout" ? "box-layout px-3" : ""}`}
            onClick={() => dispatch(setLayoutType(type))}
          >
            <div className="header bg-light">
              <CommonUL />
            </div>
            <div className="body">
              <ul className="simple-list flex-row">
                <li className={type === "rtl" ? "bg-light body" : "bg-light sidebar"}>
                  {label === "RTL" ? <Badge color="primary">{label}</Badge> : ""}
                </li>
                <li className={type === "rtl" ? "bg-light sidebar" : "bg-light body"}>
                  {label !== "RTL" ? <Badge color="primary">{label}</Badge> : ""}
                </li>
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};
export default LayoutType;
