import { SidebarMenuList } from "@/data/layout/SidebarMenuList";
import { useAppSelector } from "@/redux/hooks";
import { MenuItem } from "@/types/layout";
import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import SubMenu from "./Submenu";

const MenuList = () => {
  const { pinedMenu } = useAppSelector((state) => state.layout);
  const [activeMenu, setActiveMenu] = useState<MenuItem[]>([]);
  const { t } = useTranslation("common");
  const shouldHideMenu = (mainMenu: MenuItem) =>
    mainMenu?.Items?.map((data) => data.title).every((titles) => pinedMenu.includes(titles));

  return (
    <>
      {SidebarMenuList &&
        SidebarMenuList.map((mainMenu, index) => (
          <Fragment key={index}>
            <li className={`sidebar-main-title ${shouldHideMenu(mainMenu) ? "d-none" : ""}`}>
              <div>
                <h6 className="lan-1">{t(`${mainMenu.title}`)}</h6>
              </div>
            </li>
            <SubMenu menu={mainMenu.Items} activeMenu={activeMenu} setActiveMenu={setActiveMenu} level={0} />
          </Fragment>
        ))}
    </>
  );
};

export default MenuList;
