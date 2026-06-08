import { createSlice } from "@reduxjs/toolkit";
import ConfigDB from "@/config/themeConfig";

const initialState = {
  layoutType: ConfigDB.settings.layout_type,
  layoutName: "dubai",
  sidebarTypes: ConfigDB.settings.sidebar.type,
  mixBackgroundLayout: ConfigDB.color.mix_background_layout,
  sideBarIconType: ConfigDB.settings.sidebar.iconType,
  colors: {
    primaryColor: ConfigDB.color.primary_color,
    secondaryColor: ConfigDB.color.secondary_color,
  },
  margin: 0,
};

const ThemeCustomizerSlice = createSlice({
  name: "ThemeCustomizer",
  initialState,
  reducers: {
    setLayoutType: (state, action) => {
      state.layoutType = action.payload;
      ConfigDB.settings.layout_type = action.payload;
      if (action.payload === "rtl") {
        document.body.classList.add("rtl");
        document.body.classList.remove("box-layout", "ltr");
        document.documentElement.dir = "rtl";
      } else if (action.payload === "ltr") {
        document.body.classList.add("ltr");
        document.body.classList.remove("box-layout", "rtl");
        document.documentElement.dir = "ltr";
      } else if (action.payload === "box-layout") {
        document.body.classList.add("box-layout");
        document.body.classList.remove("ltr", "rtl", "offcanvas");
        document.documentElement.dir = "ltr";
      }
    },
    setLayoutName: (state, action) => {
      state.layoutName = action.payload;
    },
    addSidebarTypes: (state, action) => {
      state.sidebarTypes = action.payload;
      ConfigDB.settings.sidebar.type = action.payload;
    },
    scrollToLeft: (state) => {
      state.margin += 500;
    },
    scrollToRight: (state) => {
      state.margin -= 500;
    },
    addSidebarIconType: (state, action) => {
      state.sideBarIconType = action.payload;
      ConfigDB.settings.sidebar.iconType = action.payload;
      localStorage.setItem("sideBarIconType", action.payload);
    },
    addSideBarBackGround: (state, action) => {
      state.mixBackgroundLayout = action.payload;
      ConfigDB.color.mix_background_layout = action.payload;

      if (action.payload === "light-only") {
        document.body.classList.add("light-only");
        document.body.classList.remove("dark-sidebar", "dark-only");
      } else if (action.payload === "dark-only") {
        document.body.classList.add("dark-only");
        document.body.classList.remove("dark-sidebar", "light-only");
      } else if (action.payload === "dark-sidebar") {
        document.body.classList.add("dark-sidebar");
        document.body.classList.remove("light-only", "dark-only");
      }
    },
    addColor: (state, action) => {
      state.colors.primaryColor = action.payload.colorBackground1;
      state.colors.secondaryColor = action.payload.colorBackground2;

      ConfigDB.color.primary_color = action.payload.colorBackground1;
      ConfigDB.color.secondary_color = action.payload.colorBackground2;

      localStorage.setItem("primaryColor", action.payload.colorBackground1);
      localStorage.setItem("secondaryColor", action.payload.colorBackground2);
    },
  },
});

export const {
  setLayoutType,
  setLayoutName,
  addSidebarTypes,
  scrollToLeft,
  scrollToRight,
  addSidebarIconType,
  addSideBarBackGround,
  addColor,
} = ThemeCustomizerSlice.actions;

export default ThemeCustomizerSlice.reducer;
