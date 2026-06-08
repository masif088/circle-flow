/* eslint-disable react-hooks/exhaustive-deps */
import ConfigDB from "@/config/themeConfig";
import { Href } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { setPinedMenu } from "@/redux/reducers/layouts/layoutSlice";
import { MenuItem, MenuListProps } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { Badge } from "reactstrap";

const SubMenu: React.FC<MenuListProps> = ({ menu, setActiveMenu, activeMenu, level }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { t } = useTranslation("common");
  const { pinedMenu } = useAppSelector((state) => state.layout);
  const sideBarIcon = ConfigDB.settings.sidebar.iconType;

  const handlePined = (title: string) => {
    const updatedMenu = pinedMenu.includes(title) ? pinedMenu.filter((item) => item !== title) : [...pinedMenu, title];
    dispatch(setPinedMenu(updatedMenu));
  };

  const isMenuExpanded = (item: MenuItem): boolean => {
    return activeMenu[level]?.title === item.title;
  };

  const isActive = (item: MenuItem): boolean => {
    if (item.path === pathname) return true;
    if (item.menu) {
      return item.menu.some((sub) => isActive(sub));
    }
    return false;
  };

  useEffect(() => {
    const findActivePath = (items: MenuItem[]): MenuItem[] | null => {
      for (const item of items) {
        if (item.path === pathname) {
          return [item];
        }
        if (item.menu) {
          const subPath = findActivePath(item.menu);
          if (subPath) {
            return [item, ...subPath];
          }
        }
      }
      return null;
    };

    const activePath = findActivePath(menu || []);
    if (activePath) {
      const temp = [...activeMenu];
      activePath.forEach((item, idx) => {
        temp[level + idx] = item;
      });
      temp.length = level + activePath.length;
      setActiveMenu(temp);
    }
  }, [pathname]);

  return (
    <Fragment>
      {menu?.map((item, index) => {
        const expanded = isMenuExpanded(item);
        const active = isActive(item) || activeMenu[level]?.title === item.title;
        const pinned = item.title && pinedMenu.includes(item.title);

        return (
          <li key={index} className={`${level === 0 ? "sidebar-list" : ""} ${pinned ? "pined" : ""} ${active ? "active" : ""}`}>
            {level === 0 && item.title && <i className="fa fa-thumb-tack" onClick={() => handlePined(item.title)}></i>}

            {item.badge && <Badge className={item.badge} color="none">{item.badgeName}</Badge>}

            <Link
              href={item.path ?? Href}
              className={`${level === 0 ? "sidebar-link sidebar-title" : ""} ${pinned ? "pined" : ""} ${
                active ? "active" : ""
              }`}
              onClick={() => {
                const temp = [...activeMenu];
                temp[level] = temp[level]?.title !== item.title ? item : ({} as MenuItem);
                setActiveMenu(temp);
              }}
            >
              {item.icon && <SvgIcon className={`${sideBarIcon}-icon`} iconId={`${sideBarIcon}-${item.icon}`} />}
              {level === 0 ? <span>{t(item.title)}</span> : t(item.title)}
              {item.menu && (
                <div className="according-menu">
                  {isMenuExpanded(item) ? <i className="fa fa-angle-down" /> : <i className="fa fa-angle-right" />}
                </div>
              )}
            </Link>

            {item.menu && (
              <ul className="sidebar-submenu" style={{ display: expanded ? "block" : "none" }}>
                <SubMenu menu={item.menu} activeMenu={activeMenu} setActiveMenu={setActiveMenu} level={level + 1} />
              </ul>
            )}
          </li>
        );
      })}
    </Fragment>
  );
};

export default SubMenu;
