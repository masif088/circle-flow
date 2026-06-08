"use client";
import BreadCrumbs from "@/components/shared/breadCrumbs";
import ConfigDB from "@/config/themeConfig";
import { Dashboard, Default } from "@/constants";
import { SidebarMenuList } from "@/data/layout/SidebarMenuList";
import { LayoutList } from "@/data/layout/ThemeCustomizer";
import FooterLayout from "@/layouts/footer";
import Header from "@/layouts/header";
import Sidebar from "@/layouts/sidebar/index";
import TapTop from "@/layouts/TapTop";
import ThemeCustomizer from "@/layouts/themeCustomizer";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setSidebarToggle } from "@/redux/reducers/layouts/layoutSlice";
import { addSidebarTypes, setLayoutName } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { MenuItem } from "@/types/layout";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment, useEffect, useState } from "react";

export default function LangLayout({ children }: { children: React.ReactNode }) {
  const { sidebarTypes, layoutName } = useAppSelector((state) => state.themeCustomizer);
  const { sideBarToggle } = useAppSelector((state) => state.layout);
  const dispatch = useAppDispatch();
  const fullPath = usePathname();
  const searchParams = useSearchParams();

  const [titles, setTitles] = useState({ mainTitle: Dashboard, parent: Default });

  const getBreadCrumbData = (
    menuList: MenuItem[],
    currentPath: string,
    parentTitle: string = Default
  ): { mainTitle: string; parent: string } => {
    for (const menu of menuList) {
      if (menu.path === currentPath) {
        return { mainTitle: menu.title, parent: parentTitle };
      }
      if (menu.Items) {
        for (const item of menu.Items) {
          if (item.path === currentPath) {
            return { mainTitle: item.title, parent: menu.title };
          }
          if (item.menu) {
            const result = getBreadCrumbData(item.menu, currentPath, item.title);
            if (result.mainTitle !== Dashboard) {
              return result;
            }
          }
        }
      }
      if (menu.menu) {
        const result = getBreadCrumbData(menu.menu, currentPath, menu.title);
        if (result.mainTitle !== Dashboard) {
          return result;
        }
      }
    }

    return { mainTitle: Dashboard, parent: Default };
  };

  useEffect(() => {
    const data = getBreadCrumbData(SidebarMenuList, fullPath);
    setTitles(data);
  }, [fullPath]);

  useEffect(() => {
    const layoutFromUrl = searchParams.get("layout");
    if (layoutFromUrl) {
      const matchedLayout = LayoutList.find((item) => item.name === layoutFromUrl);
      if (matchedLayout) {
        dispatch(setLayoutName(matchedLayout.name));
        dispatch(addSidebarTypes(matchedLayout.class));
      }
    } else {
      const defaultLayout = LayoutList.find((item) => item.name === "dubai") || LayoutList[0];
      dispatch(setLayoutName(defaultLayout.name));
      dispatch(addSidebarTypes(defaultLayout.class));
    }
  }, [searchParams, dispatch]);

  const updateSidebarBasedOnWidth = () => {
    const windowWidth = window.innerWidth;
    const currentLayout = LayoutList.find((item) => item.name === layoutName);
    if (currentLayout && currentLayout.class.includes("horizontal-wrapper")) {
      if (windowWidth <= 991) {
        dispatch(setSidebarToggle(true));
        dispatch(addSidebarTypes("compact-wrapper"));
      } else {
        dispatch(setSidebarToggle(false));
        if (sidebarTypes === "horizontal-wrapper") {
          dispatch(addSidebarTypes("horizontal-wrapper"));
        } else {
          dispatch(addSidebarTypes(currentLayout.class));
        }
      }
    } else {
      if (windowWidth <= 1184) {
        dispatch(setSidebarToggle(true));
      } else {
        dispatch(setSidebarToggle(false));
      }
    }
  };

  useEffect(() => {
    updateSidebarBasedOnWidth();
    const handleResize = () => updateSidebarBasedOnWidth();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [layoutName]);

  useEffect(() => {
    document.documentElement.style.setProperty("--theme-default", ConfigDB.color.primary_color);
    document.documentElement.style.setProperty("--theme-secondary", ConfigDB.color.secondary_color);
    const layout = ConfigDB.color.mix_background_layout;
    const mode = localStorage.getItem("mode-cuba");
    if (layout === "light-only" || layout === "dark-only") {
      if (mode) {
        document.body.classList.add(mode);
      }
    } else {
      document.body.classList.add(layout);
    }
  }, []);

  return (
    <Fragment>
      <TapTop />
      <div className={`page-wrapper ${sideBarToggle ? "compact-wrapper" : sidebarTypes}`} id="pageWrapper">
        <Header />
        <div className="page-body-wrapper">
          <Sidebar />
          <div className="page-body">
            <BreadCrumbs mainTitle={titles.mainTitle} parent={titles.parent} />
            {children}
          </div>
          <FooterLayout />
        </div>
      </div>
      <ThemeCustomizer />
    </Fragment>
  );
}
