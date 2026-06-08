import { LightLayoutTitle } from "@/constants";
import { LightColorOptions } from "@/data/layout/ThemeCustomizer";
import { addColor, addSideBarBackGround } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { Fragment } from "react";
import { useDispatch } from "react-redux";

const LightLayout = () => {
  const dispatch = useDispatch();

  const handleColorChange = (primaryColor: string, secondaryColor: string) => {
    dispatch(addSideBarBackGround("light-only"));
    dispatch(addColor({ colorBackground1: primaryColor, colorBackground2: secondaryColor }));
    document.documentElement.style.setProperty("--theme-default", primaryColor);
    document.documentElement.style.setProperty("--theme-secondary", secondaryColor);
  };

  return (
    <Fragment>
      <h6>{LightLayoutTitle}</h6>
      <ul className="layout-grid customizer-color">
        {LightColorOptions.map((colorOption, index) => (
          <li
            key={index}
            className="color-layout"
            data-attr={colorOption.name}
            data-primary={colorOption.primary}
            data-secondary={colorOption.secondary}
            onClick={() => handleColorChange(colorOption.primary, colorOption.secondary)}
          >
            <div></div>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default LightLayout;
