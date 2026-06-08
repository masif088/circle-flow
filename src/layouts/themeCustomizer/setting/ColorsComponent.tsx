import ConfigDB from "@/config/themeConfig";
import { ApplyButton, UnlimitedColorTitle } from "@/constants";
import { addColor } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { ColorsType } from "@/types/layout";
import React, { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import { Button } from "reactstrap";

const ColorsComponent = () => {
  const storedPrimaryColor = ConfigDB.color.primary_color;
  const storedSecondaryColor = ConfigDB.color.secondary_color;
  const [colors, setColors] = useState<ColorsType>({
    colorBackground1: storedPrimaryColor,
    colorBackground2: storedSecondaryColor,
  });
  const dispatch = useDispatch();

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setColors((prevColors) => ({
      ...prevColors,
      [name]: value,
    }));
  };
  const applyColors = () => {
    dispatch(addColor({ colorBackground1: colors.colorBackground1, colorBackground2: colors.colorBackground2 }));
    document.documentElement.style.setProperty("--theme-default", colors.colorBackground1);
    document.documentElement.style.setProperty("--theme-secondary", colors.colorBackground2);
  };

  return (
    <Fragment>
      <h6>{UnlimitedColorTitle}</h6>
      <ul className="layout-grid unlimited-color-layout">
        <input type="color" name="colorBackground1" value={colors.colorBackground1} onChange={handleColorChange} />
        <input type="color" name="colorBackground2" value={colors.colorBackground2} onChange={handleColorChange} />
        <Button color="primary" className="color-apply-btn" onClick={applyColors}>
          {ApplyButton}
        </Button>
      </ul>
    </Fragment>
  );
};
export default ColorsComponent;
