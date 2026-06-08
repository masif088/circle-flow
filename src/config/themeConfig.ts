import { getFromLocalStorage } from "@/utils";

const ConfigDB = {
  settings: {
    layout_type: "ltr",
    layout_class: getFromLocalStorage("sidebarTypes", "compact-wrapper"),
    sidebar: {
      type: getFromLocalStorage("sidebarTypes", "compact-wrapper"),
      iconType: getFromLocalStorage("sideBarIconType", "stroke"),
    },
    sidebar_setting: "default-sidebar",
  },
  color: {
    primary_color: getFromLocalStorage("primaryColor", "#7366FF"),
    secondary_color: getFromLocalStorage("secondaryColor", "#838383"),
    success_color: "#65c15c",
    mix_background_layout: "light-only",
  },
  router_animation: "fadeIn",
};

export default ConfigDB;