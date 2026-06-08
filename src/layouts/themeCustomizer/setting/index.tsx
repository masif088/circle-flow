import LayoutType from "./LayoutType";
import SideBarIconType from "./SideBarIconType";
import SidebarType from "./SidebarType";
import LightLayout from "./LightLayout";
import DarkLayout from "./DarkLayout";
import ColorsComponent from "./ColorsComponent";
import MixLayout from "./MixLayout";
import { Fragment } from "react/jsx-runtime";
import Links from "./Links";

const Setting = () => {
  return (
    <Fragment>
      <LayoutType />
      <SidebarType />
      <ColorsComponent />
      <LightLayout />
      <DarkLayout />
      <SideBarIconType />
      <MixLayout />
      <Links />
    </Fragment>
  );
};
export default Setting;
