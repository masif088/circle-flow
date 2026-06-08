import { MixLayoutTitle } from "@/constants";
import { MixLayoutList } from "@/data/layout/ThemeCustomizer";
import { addSideBarBackGround } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { useDispatch } from "react-redux";
import { Fragment } from "react/jsx-runtime";
import { Badge } from "reactstrap";
import CommonUL from "./common/CommonUL";

const MixLayout = () => {
  const dispatch = useDispatch();
  const handleMixLayout = (data: string) => dispatch(addSideBarBackGround(data));

  return (
    <Fragment>
      <h6>{MixLayoutTitle}</h6>
      <ul className="layout-grid customizer-mix">
        {MixLayoutList.map((layout, index) => (
          <li
            key={index}
            className={`color-layout`}
            data-attr={layout.value}
            onClick={() => handleMixLayout(layout.value)}
          >
            <div className={`header ${layout.headerClass}`}>
              <CommonUL />
            </div>
            <div className="body common-layout">
              <Badge color="secondary">{layout.label}</Badge>
              <ul>
                <li className={`sidebar ${layout.sidebarClass}`}></li>
                <li className={`body ${layout.bodyClass}`}></li>
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};
export default MixLayout;
